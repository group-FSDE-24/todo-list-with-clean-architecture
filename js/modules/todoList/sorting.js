import { todoListArray } from "./data.js";
import { printList } from "./printList.js";
import { listSorting, listSortingbyDate, todoList } from "./utils.js";

let flagString = false;

function symbolSorting() {
    flagString
        ? (listSorting.innerText = "A -> Z")
        : (listSorting.innerText = "Z -> A");
    todoListArray.sort((a, b) => {
        return flagString
            ? a.todoValue.localeCompare(b.todoValue)
            : b.todoValue.localeCompare(a.todoValue);
    });
    todoList.innerHTML = "";
    printList()

    flagString = !flagString;
}

let flagDate = false;

function dateSorting() {
    flagDate
        ? (listSortingbyDate.innerText = "NEW")
        : (listSortingbyDate.innerText = "OLD");
    todoListArray.sort((a, b) => {
        return flagDate
            ? Date.parse(b.todoDate) - Date.parse(a.todoDate)
            : Date.parse(a.todoDate) - Date.parse(b.todoDate);
    });
    todoList.innerHTML = "";
    printList()

    flagDate = !flagDate;
}

export {symbolSorting, dateSorting}