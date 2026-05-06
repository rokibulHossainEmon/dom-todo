

//  select element and store in variable
let newTask = document.querySelector('#new-task');
let form = document.querySelector('form');
let todoUI = document.querySelector('#items');
let completeUI = document.querySelector('.complete-list ul');

//add functionality
let createtask = (task) => {
    let ListItem = document.createElement('li');
    let checkBox = document.createElement('input');
    let label = document.createElement('label');
    
    label.innerText = task;
    checkBox.type = 'checkbox';
  

    ListItem.appendChild(checkBox);
    ListItem.appendChild(label);
    return ListItem;

}

let addTask = function(event)  {
    event.preventDefault();
    let listitem = createtask(newTask.value);
    todoUI.appendChild(listitem);
    newTask.value = '';
    // bind the new list item to the incomplete list
    bindInCompleteItems(listitem, completeTask);
}
let bindInCompleteItems=function(taskItem, checkBoxClick)
    {
        let checkBox = taskItem.querySelector('input[type="checkbox"]');
        checkBox.onchange = checkBoxClick;
        checkBox.onchange=checkBoxClick;
    };

let completeTask = function() {
    let listItem = this.parentNode;
    let deleteButton = document.createElement('button');
    deleteButton.innerText = 'Delete';
    deleteButton.className = 'delete';
    listItem.appendChild(deleteButton);

    let checkBox = listItem.querySelector('input[type="checkbox"]');
    checkBox.remove();
    completeUI.appendChild(listItem);
     bindCompleteItems(listItem, deleteTask);
}
let deleteTask = function() {
    let listItem = this.parentNode;
    let ul = listItem.parentNode;
    ul.removeChild(listItem);
}
let incompleteTask = function() {
let checkBox = this.querySelector('input[type="checkbox"]');
 checkBox.onchange = checkBoxClick;
}
let bindCompleteItems=function(taskItem, deleteButtonClick)
    {
        let deleteButton = taskItem.querySelector('.delete');
        deleteButton.onclick = deleteButtonClick;
    }

    for (let i = 0; i < todoUI.children.length; i++) {
        bindInCompleteItems(todoUI.children[i], completeTask);
    }
    for (let i = 0; i < completeUI.children.length; i++) {
        bindCompleteItems(completeUI.children[i], deleteTask);
    }

form.addEventListener('submit', addTask);