import { addToDo } from "./addToDo.js";
import { todoListArray } from "./data.js";

export function printList() {
    todoListArray.forEach((element) => {
        addToDo(element);
    });
}