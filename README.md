# Learning JavaScript Data Structures and Algorithms

Book development — *Learning JavaScript Data Structures and Algorithms*, Packt Publishing.

## Install Jupyter and run the notebooks

A notebook (`.ipynb`) combines explanations, executable code cells, and their output. You open the file in Jupyter rather than installing the notebook itself.

These notebooks run **JavaScript**. Python runs Jupyter's interface, Node.js executes the examples, and the **IJavascript kernel** connects the two. The [Chapter 4 notebook](src/chapter4/chapter4_examples.ipynb) includes the runnable JavaScript examples and links to the companion TypeScript files.

### Move an existing Node 24 setup into this project

On macOS, if you already have the patched **JavaScript (Node 24)** kernel installed under your user account as `jsbook-node24`, run this from the project root:

```sh
bash setup-local-jupyter.sh
```

The script copies the patched IJavascript installation into `.ijavascript`, installs JupyterLab in `.venv`, and registers a project-local kernel. After every chapter notebook runs successfully on Node 24, it removes the user-wide `jsbook-node24`, `jsbook`, and `javascript` kernels and uninstalls global IJavascript from Node 20.20.2 and 24.19.0. Use the manual setup below if you need those kernels for other projects or are setting up Jupyter for the first time.

The script opens JupyterLab at the project root. Open any chapter notebook under `src` and select **JavaScript (Node 24)**. For later sessions, run `.venv/bin/jupyter lab` from the project root.

### 1. Install the prerequisites

Install [Python 3](https://www.python.org/downloads/) and a [Node.js LTS release](https://nodejs.org/en/download/) (includes npm). If you already have them, skip their installation. Open a new terminal afterward.

Check that they are available:

```sh
python3 --version
node --version
npm --version
```

On Windows, use `py --version` instead of `python3 --version`. The chapter uses modern JavaScript features such as private fields, `Array.at()`, and `Object.hasOwn()`.

### 2. Install Jupyter in a virtual environment

Open a terminal in this project's root folder. On your Mac, that is:

```sh
cd "/Users/arismarko/Projects/Book-development---Learning-JavaScript-Data-Structures-and-Algorithms"
```

On another computer, substitute the location where you downloaded or cloned the project.

**macOS / Linux:**

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install jupyterlab notebook
```

If this project already has a working `.venv`, skip its creation and start with activation.

**Windows (Command Prompt):**

```bat
py -m venv .venv
.venv\Scripts\activate.bat
python -m pip install --upgrade pip
python -m pip install jupyterlab notebook
```

This installs both JupyterLab and the Jupyter Notebook interface. Either can open the same notebook files. The virtual environment keeps Python dependencies local to this project. These installation commands follow the [official Jupyter installation guide](https://jupyter.org/install).

### 3. Install the JavaScript kernel

Keep the virtual environment active and run:

```sh
npm install -g ijavascript
ijsinstall --spec-path=full --hide-undefined
jupyter kernelspec list
```

The list should include `javascript`. The npm command installs IJavascript; `ijsinstall` registers it with Jupyter for your user. Full paths help Jupyter find Node.js. If you later change your Node.js installation, rerun `ijsinstall --spec-path=full --hide-undefined`. See the [IJavascript installation guide](https://github.com/n-riesco/ijavascript/blob/master/doc/install.md) and [kernel options](https://github.com/n-riesco/ijavascript/blob/master/doc/usage.md).

### 4. Open Chapter 4 and run it

From the project root, with the virtual environment active:

```sh
jupyter lab src/chapter4/chapter4_examples.ipynb
```

Alternatively, use the Jupyter Notebook interface:

```sh
jupyter notebook src/chapter4/chapter4_examples.ipynb
```

Run one of these commands. Keep that terminal open while using Jupyter. If a browser does not open automatically, open the local URL printed in the terminal.

1. Select the **JavaScript (Node.js)** kernel; some installations label it **Javascript (Node.js)**.
2. If Jupyter reports that **`jsbook`** is missing, choose the installed JavaScript kernel. `jsbook` is the original author's local kernel name; you do not need that exact name. You can also change it through **Kernel → Change Kernel**.
3. Choose **Run → Run All Cells** to execute the notebook from top to bottom. To run one cell, select it and press **Shift+Enter**.
4. Look for **`All Chapter 4 checks passed.`** near the end.
5. Save the notebook to retain your outputs and kernel selection.

Run the `Stack` definition before cells that use it. After restarting a kernel, run all cells again to recreate the definitions. The supplied TypeScript examples have been adapted to executable JavaScript for this notebook.

### Run Chapter 10

The tree examples, all 12 checkpoint solutions, and the three main exercise solutions are available as executable JavaScript cells in [the Chapter 10 notebook](src/chapter10/chapter10_examples.ipynb). With `.venv` active, launch it from the project root:

```sh
jupyter lab src/chapter10/chapter10_examples.ipynb
```

Select **JavaScript (Node.js)** and run all cells from the top. The final code cell should print **`All Chapter 10 checks passed.`**

### Run Chapter 11

The binary heap and heap sort examples are available in [the Chapter 11 notebook](src/chapter11/chapter11_examples.ipynb). With `.venv` active, launch it from the project root:

```sh
jupyter lab src/chapter11/chapter11_examples.ipynb
```

Select **JavaScript (Node.js)** and run all cells from the top. The final cell should print **`All Chapter 11 checks passed.`**

### Run Chapter 12

The graph examples and worked solutions for all 12 “Try it” tasks are in [the Chapter 12 notebook](src/chapter12/chapter12_examples.ipynb). With `.venv` active, launch it from the project root:

```sh
jupyter lab src/chapter12/chapter12_examples.ipynb
```

Select **JavaScript (Node.js)** and run all cells from the top. The final code cell should print **`All Chapter 12 checks passed.`**

### Run Chapter 13

The sorting, searching, and shuffle examples, plus worked solutions for all 12 “Try it” tasks, are in [the Chapter 13 notebook](src/chapter13/chapter13_examples.ipynb). With `.venv` active, launch it from the project root:

```sh
jupyter lab src/chapter13/chapter13_examples.ipynb
```

Select **JavaScript (Node.js)** and run all cells from the top. The final code cell should print **`All Chapter 13 checks passed.`**

### Run Chapter 14

The divide-and-conquer, dynamic programming, greedy, backtracking, and functional programming examples are in [the Chapter 14 notebook](src/chapter14/chapter14_examples.ipynb). It includes reconstructed solutions, explanatory tables, maze paths, and a Sudoku solver. Every code cell runs independently and can be rerun.

```sh
jupyter lab src/chapter14/chapter14_examples.ipynb
```

Select **JavaScript (Node.js)**. Run all cells and look for **`All Chapter 14 checks passed.`** in the final code cell.

### Run Chapter 15

The algorithm complexity examples, reference tables, and worked solutions for all seven exercises are in [the Chapter 15 notebook](src/chapter15/chapter15_examples.ipynb). With `.venv` active, launch it from the project root:

```sh
jupyter lab src/chapter15/chapter15_examples.ipynb
```

Select **JavaScript (Node.js)** and run all cells from the top. The final code cell should print **`All Chapter 15 checks passed.`**

### Run Chapter 16

The substring searches, dictionary matching, suffix-array queries, GCD, modular exponentiation, and all seven worked exercises are in [the Chapter 16 notebook](src/chapter16/chapter16_examples.ipynb). Every code cell can run independently and be rerun.

```sh
jupyter lab src/chapter16/chapter16_examples.ipynb
```

Select **JavaScript (Node.js)**. Run all cells and look for **`All Chapter 16 checks passed.`** in the final code cell.

### 5. Start it again later

You only need to install the dependencies once. On macOS / Linux, open a terminal in the project folder and run:

```sh
source .venv/bin/activate
jupyter lab src/chapter4/chapter4_examples.ipynb
```

On Windows Command Prompt, activate with `.venv\Scripts\activate.bat` instead. To stop Jupyter, press **Ctrl+C** in its terminal and confirm shutdown if prompted. Then run `deactivate` to leave the virtual environment.

### Troubleshooting

| Problem | What to do |
| --- | --- |
| `jupyter: command not found` | Activate `.venv` and install Jupyter using the commands above. |
| No JavaScript kernel is listed | With `.venv` active, rerun `ijsinstall --spec-path=full --hide-undefined`, then restart Jupyter. |
| `ijsinstall` is not found | Reopen your terminal, reactivate `.venv`, and check that npm's global executables are on your PATH. On Windows Command Prompt, try `%APPDATA%\npm\ijsinstall --spec-path=full --hide-undefined`. |
| Syntax errors mentioning Python | Switch from the Python kernel to the JavaScript kernel. |
| `Stack is not defined` | Run all cells from the top so the class definition executes first. |
| Kernel fails after a Node.js upgrade | Reinstall IJavascript under the active Node.js version and rerun the kernel registration command. |
| npm reports a compiler or ZeroMQ build error | Consult the platform-specific prerequisites in the linked IJavascript installation guide. |

## Chapter 7: Sets

[Open the Chapter 7 notebook](src/chapter7/chapter7_examples.ipynb). It includes its own setup instructions and all implementations, examples, exercises, and checks.

After following the installation steps above, activate `.venv` and launch it from the project root:

```sh
jupyter lab src/chapter7/chapter7_examples.ipynb
```

Select the JavaScript kernel, run all cells, and look for `All Chapter 7 checks passed.`
