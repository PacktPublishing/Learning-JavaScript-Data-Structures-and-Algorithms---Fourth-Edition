import Stack from "./stack";

interface EditorAction {
  type: 'typing';
  text: string;
}

(() => {
  const undoStack = new Stack<EditorAction>();
  console.log(undoStack.isEmpty()); // true
  let editorText = '';

  for (const character of 'Stack') {
    editorText += character;
    undoStack.push({ type: 'typing', text: character });
  }
  console.log(undoStack.peek()); // { type: 'typing', text: 'k' }
  console.log(undoStack.size); // 5

  const lastAction = undoStack.pop();
  if (lastAction !== undefined) {
    editorText = editorText.slice(0, editorText.length - lastAction.text.length);
    console.log('Undo:', lastAction);
  }
  console.log(editorText); // 'Stac'
  console.log(undoStack.size); // 4
})();
