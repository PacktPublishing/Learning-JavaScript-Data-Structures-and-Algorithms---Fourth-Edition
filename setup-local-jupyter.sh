#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

user_install="$HOME/.local/share/jsbook-node24"
user_kernels="$HOME/Library/Jupyter/kernels"
local_install="$PWD/.ijavascript"
nvm_dir="${NVM_DIR:-$HOME/.nvm}"

if [[ ! -f "$local_install/ijavascript/lib/kernel.js" ||
      ! -f "$local_install/kernel/kernel.json" ]]; then
  test -f "$user_install/ijavascript/lib/kernel.js"
  test -f "$user_kernels/jsbook-node24/kernel.json"
  mkdir -p "$local_install/kernel"
  cp -R "$user_install/ijavascript" "$user_install/node_modules" "$local_install/"
  LOCAL_INSTALL="$local_install" USER_KERNELS="$user_kernels" python3 - <<'PY'
import json
import os
from pathlib import Path

local_install = Path(os.environ["LOCAL_INSTALL"])
source = Path(os.environ["USER_KERNELS"]) / "jsbook-node24/kernel.json"
spec = json.loads(source.read_text())
spec["argv"][1] = str(local_install / "ijavascript/lib/kernel.js")
(local_install / "kernel/kernel.json").write_text(json.dumps(spec, indent=2))
PY
fi

python3 -m venv .venv
.venv/bin/python -m pip install jupyterlab
.venv/bin/jupyter kernelspec install --sys-prefix --name jsbook-local-node24 "$local_install/kernel"
.venv/bin/python - <<'PY'
import subprocess
from pathlib import Path

import nbformat
from nbclient import NotebookClient

notebooks = sorted(Path("src").glob("chapter*/chapter*_examples.ipynb"),
                   key=lambda path: int(path.parent.name.removeprefix("chapter")))
if not notebooks:
    raise SystemExit("No chapter notebooks found.")

for notebook in notebooks:
    book = nbformat.read(notebook, as_version=4)
    book.cells.insert(0, nbformat.v4.new_code_cell("process.version"))
    NotebookClient(book, kernel_name="jsbook-local-node24", timeout=30).execute(
        cwd=str(notebook.parent.resolve()),
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    version = book.cells[0].outputs[0].data["text/plain"].strip("'\"")
    if not version.startswith("v24."):
        raise SystemExit(f"{notebook.name}: expected Node 24, got {version}")
    print(f"{notebook.name} passed on {version}.", flush=True)
PY

for version in 24.19.0 20.20.2; do
  node_prefix="$nvm_dir/versions/node/v$version"
  if [[ -x "$node_prefix/bin/npm" ]]; then
    PATH="$node_prefix/bin:$PATH" "$node_prefix/bin/npm" uninstall --global --prefix "$node_prefix" ijavascript
  fi
done
rm -rf -- "$user_kernels/jsbook-node24" "$user_kernels/jsbook" \
  "$user_kernels/javascript" "$user_install"

exec .venv/bin/jupyter lab
