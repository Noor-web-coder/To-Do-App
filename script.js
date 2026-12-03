
const AddBtn = document.querySelector("#AddBtn");
const input = document.querySelector("#input");
const  taskList = document.querySelector(".List");
const progressfile= document.querySelector(".progress_fill");
const form = document.querySelector("#Form");

let tasks = JSON.parse(localStorage.getItem("task")) || [];




function saveTask(){
    localStorage.setItem("tasks" , JSON.stringify(tasks));
}

function AddTask(e){
    e.preventDefault();
    let inputTask = input.value.trim();
    if(inputTask === ""){
        alert("please input task..")
    }else{
    tasks.push({text : inputTask, done : false});
    saveTask();
    showTask();
    updatevalue();
    }
}


function showTask(){
    let  taskList = document.querySelector(".List");
    taskList.innerHTML = ""
    tasks.forEach((task , i) => {
        let li = document.createElement("li");
        li.innerHTML =
        `<input type="checkbox" id ="check" onclick = updatevalue()>
        <span class ="listText">${task.text}</span>
        <button class="delBtn" onclick = deletTask(${i})><i class="fa-solid fa-trash"></i></button>`;
        taskList.appendChild(li);
    });
}
showTask()

function updatevalue(){
    let alltask = document.querySelectorAll(".List li");
    let persontage = 0;
    let done = 0;
    let total = alltask.length;
    alltask.forEach(item =>{
        let check = item.querySelector("#check");
        if(check.checked){
            done++
        }
    })
    if(total > 0){
        persontage = Math.round((done / total)*100);
    }
    const persontageTask = document.querySelector(".persontage_task");
    persontageTask.innerHTML = `<p> ${persontage}% -${done} of ${total}taks</p>`;
    progressfile.style.width = persontage+"%";
}


function deletTask(index){
    tasks.splice(index, 1);
    showTask();
    updatevalue();
}

function showDate(){
    let Today = new Date();
    let Days = ["Sunday","Monday","Teusday","Wednesday",
        "Thursday","Friday","Saturday"];

    let months = ["Janvuary","February","March","April","May",
        "Jun","July","August","September","October","November","December"];

    let dayName = Days[Today.getDay()];
    let monthName = months[Today.getMonth()];
    let date = Today.getDate();
    let year = Today.getFullYear();
    let DomDate = document.querySelector(".Date");

    DomDate.innerHTML = `<p>${dayName}, ${monthName} ,${date}, ${year}.Today</p>`


}
showDate();


form.addEventListener("submit", AddTask);





