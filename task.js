let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let timer;
let timeLeft = 1500;

function displayTasks(){

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");
        li.textContent = task.text;

        if(task.completed){
            li.classList.add("completed");
        }

        li.onclick = ()=>{
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent="X";

        deleteBtn.onclick=(e)=>{
            e.stopPropagation();
            tasks.splice(index,1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);

    });
}

function addTask(){

    const input = document.getElementById("taskInput");

    if(input.value==="") return;

    tasks.push({
        text:input.value,
        completed:false
    });

    input.value="";

    saveTasks();
    displayTasks();
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function startTimer(){

    clearInterval(timer);

    timer = setInterval(()=>{

        if(timeLeft<=0){
            clearInterval(timer);
            alert("Study Session Completed!");
        }

        timeLeft--;

        let minutes = Math.floor(timeLeft/60);
        let seconds = timeLeft%60;

        document.getElementById("timer").textContent =
        `${minutes}:${seconds<10?'0':''}${seconds}`;

    },1000);
}

function resetTimer(){
    clearInterval(timer);
    timeLeft = 1500;
    document.getElementById("timer").textContent="25:00";
}

displayTasks();