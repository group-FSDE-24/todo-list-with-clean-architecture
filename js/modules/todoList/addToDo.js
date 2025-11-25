import { todoListArray } from "./data.js";
import { todoList } from "./utils.js";

export function addToDo(todo) {
    const todoItem = document.createElement("li");
    todoItem.innerHTML = `<span>${todo.todoValue}</span> | <span>todo Date - ${todo.todoDate}</span><button id="done">DONE</button>`;
  
    function checkStatus() {
      todoItem.querySelector("span").style = "text-decoration: line-through;";
      todoItem.querySelector("#done").disabled = true;
    }
  
    if (!todo.status) {
      checkStatus();
    }
  
    todoItem.querySelector("#done").addEventListener("click", function (ev) {
      let idIndex = todoListArray.findIndex((item) => item.id === todo.id);
      todoListArray[idIndex].status = false;
      console.log(todoListArray);
      checkStatus();
    });
  
    todoList.appendChild(todoItem);
  }