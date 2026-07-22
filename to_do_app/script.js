let data = JSON.parse(localStorage.getItem("todos")) || [];

let task = document.getElementById("task");
let add = document.getElementById("add");
let list = document.getElementById("list");

showTask();

add.addEventListener("click", addTask);

task.addEventListener("keypress", function(e){
    if(e.key=="Enter"){
        addTask();
    }
});

function addTask(){

    let value = task.value.trim();

    if(value==""){
        alert("Enter a task");
        return;
    }

    let obj = {
        text:value,
        completed:false
    };

    data.push(obj);

    saveData();

    showTask();

    task.value="";
}

function showTask(){

    list.innerHTML="";

    data.forEach(function(item,index){

        makeTask(item,index);

    });

}

function makeTask(item,index){

    let li=document.createElement("li");

    let left=document.createElement("div");
    left.className="left";

    let check=document.createElement("input");
    check.type="checkbox";
    check.checked=item.completed;

    check.addEventListener("change",function(){

        completeTask(index);

    });

    let text=document.createElement("span");
    text.innerText=item.text;

    if(item.completed){
        text.classList.add("done");
    }

    left.appendChild(check);
    left.appendChild(text);

    let right=document.createElement("div");
    right.className="right";

    let edit=document.createElement("button");
    edit.innerText="Edit";

    edit.addEventListener("click",function(){

        editTask(index);

    });

    let del=document.createElement("button");
    del.innerText="Delete";

    del.addEventListener("click",function(){

        deleteTask(index);

    });

    right.appendChild(edit);
    right.appendChild(del);

    li.appendChild(left);
    li.appendChild(right);

    list.appendChild(li);
}

function deleteTask(index){

    data.splice(index,1);

    saveData();

    showTask();

}

function editTask(index){

    let value=prompt("Edit Task",data[index].text);

    if(value==null){
        return;
    }

    value=value.trim();

    if(value==""){
        alert("Task cannot be empty");
        return;
    }

    data[index].text=value;

    saveData();

    showTask();

}

function completeTask(index){

    data[index].completed=!data[index].completed;

    saveData();

    showTask();

}

function saveData(){

    localStorage.setItem("todos",JSON.stringify(data));

}