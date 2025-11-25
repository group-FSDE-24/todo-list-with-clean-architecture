import { dateSorting, symbolSorting } from "./modules/todoList/sorting.js";
import { todoSubmit } from "./modules/todoList/toDoForm.js";
import { listSorting, listSortingbyDate, todoForm } from "./modules/todoList/utils.js";

document.addEventListener('DOMContentLoaded', function () {
  listSorting.addEventListener('click', symbolSorting)
  listSortingbyDate.addEventListener('click', dateSorting)
  todoForm.addEventListener('submit', todoSubmit)
})






