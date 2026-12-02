#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

user_install="$HOME/.local/share/jsbook-node24"
user_kernels="$HOME/Library/Jupyter/kernels"
local_install="$PWD/.ijavascript"
nvm_dir="${NVM_DIR:-$HOME/.nvm}"

if ! command -v node >/dev/null || ! command -v npm >/dev/null ||
   [[ "$(node -p 'process.versions.node.split(".")[0]')" != 24 ]]; then
  echo 'Node.js 24 and npm are required. Activate Node 24, then rerun this script.' >&2
  exit 1
fi

migrate=false
if [[ -f "$user_install/ijavascript/lib/kernel.js" &&
      -f "$user_kernels/jsbook-node24/kernel.json" ]]; then
  migrate=true
fi

if [[ ! -f "$local_install/kernel/kernel.json" ]]; then
  mkdir -p "$local_install/kernel"
  npm install --prefix "$local_install" --ignore-scripts --save-exact \
    ijavascript@5.2.1 zeromq@6.8.0

  node <<'JS'
const fs = require('node:fs');
const path = require('node:path');
const modules = path.resolve('.ijavascript/node_modules');
const kernel = require.resolve('ijavascript/lib/kernel.js', { paths: [modules] });
const jp = require.resolve('jp-kernel/lib/jp-kernel.js', { paths: [path.dirname(kernel)] });
const jmp = require.resolve('jmp', { paths: [path.dirname(jp)] });
const compat = require.resolve('zeromq/v5-compat', { paths: [modules] });

let messaging = fs.readFileSync(jmp, 'utf8');
if (!messaging.includes('Reflect.construct(zmq.Socket')) {
  messaging = messaging
    .replace('require("zeromq")', `require(${JSON.stringify(compat)})`)
    .replace('zmq.Socket.call(this, socketType);', 'const socket = Reflect.construct(zmq.Socket, [socketType], Socket);')
    .replace('this._jmp = {', 'socket._jmp = {')
    .replace('_listeners: [],\n    };', '_listeners: [],\n    };\n    return socket;');
  if (!messaging.includes('return socket;') || !messaging.includes(JSON.stringify(compat))) {
    throw new Error('Could not apply the ZeroMQ compatibility patch to jmp.');
  }
  fs.writeFileSync(jmp, messaging);
}
const kernelSource = fs.readFileSync(jp, 'utf8')
  .replace(/^    this\.\w+Socket\.identity = identity;\r?\n/gm, '');
fs.writeFileSync(jp, kernelSource);

fs.writeFileSync('.ijavascript/kernel/kernel.json', JSON.stringify({
  argv: [process.execPath, kernel, '--hide-undefined', '{connection_file}', '--protocol=5.1'],
  display_name: 'JavaScript (Node 24)',
  language: 'javascript',
}, null, 2));
JS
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

if [[ "$migrate" == true ]]; then
  for version in 24.19.0 20.20.2; do
    node_prefix="$nvm_dir/versions/node/v$version"
    if [[ -x "$node_prefix/bin/npm" ]]; then
      PATH="$node_prefix/bin:$PATH" "$node_prefix/bin/npm" uninstall --global --prefix "$node_prefix" ijavascript
    fi
  done
  rm -rf -- "$user_kernels/jsbook-node24" "$user_kernels/jsbook" \
    "$user_kernels/javascript" "$user_install"
fi

exec .venv/bin/jupyter lab
