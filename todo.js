// export function countRemaining(todos) {
//     return todos.length;   //deliberately creating the bug
// }

export function countRemaining(todos) {
     return todos.filter((t)=> !t.done).length; //this counts the undone tasks
 }
