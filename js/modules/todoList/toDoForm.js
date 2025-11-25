import { addToDo } from "./addToDo.js";
import { todoListArray } from "./data.js";
import { fetchAdd } from "./fakeSave.js";

let id = 0;
  
export async function todoSubmit(ev) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    if (!formData.get("todoValue").trim()) {
      alert("THERE IS NO DATA");
      return;
    }
  
    id++;
  
    let todoObj = {
      todoValue: formData.get("todoValue"),
      id: id,
      todoDate: new Date(),
      status: true,
    };
  
    let res = await fetchAdd(todoObj);
  
    if (!res) return
    todoListArray.push(todoObj);
    console.log(todoListArray);
    addToDo(todoObj);
    ev.target.reset();
  }
  