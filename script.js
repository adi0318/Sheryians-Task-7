const form = document.querySelector("form")
const taskContainer = document.querySelector(".tasks");
const titleInput = document.querySelector("#taskTitle");
const categoryInput = document.querySelector("#category");
const searchInput = document.querySelector("#search");
const nav = document.querySelector("nav");
const completedSpan = document.querySelector("#completed");
const pendingSpan = document.querySelector("#pending");

const themeBtn = document.querySelector("#themeBtn");
const clearAllBtn = document.querySelector("#clearAll");

let tasksArr = [];

let updateIndex = null;

const updateCounter = () => {
    let completed = tasksArr.filter((task) => task.status === "completed").length;
    let pending = tasksArr.filter((task) => task.status === "pending").length;
    completedSpan.textContent = completed;
    pendingSpan.textContent = pending;
};

const ui = () => {
    taskContainer.innerHTML = "";

    tasksArr.forEach((task,index) => {
        taskContainer.innerHTML += 
        `<div class="task-card ${task.status === "completed"? "completed": ""}"

        data-id="${task.id}"
        data-status="${task.status}"
        data-category="${task.category}">

            <h3>${task.title}</h3>

            <p>Category: ${task.category}</p>

            <p>Status: ${task.status}</p>

            <div class="btns">

                <button onclick="editTask(${index})">Edit</button>

                <button onclick="completeTask(${index})">Complete</button>

                <button onclick="deleteTask(${index})">Delete</button>

            </div>

        </div>`;
    });

    updateCounter();
};

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = titleInput.value;
    const category = categoryInput.value;

    if(title.trim() === ""){
        alert("Enter task");
        return;
    }

    const taskObj = {
        id:Date.now(),
        title,
        category,
        status:"pending",
    };

    if(updateIndex !== null){
        tasksArr[updateIndex] = {
            ...tasksArr[updateIndex],
            title,
            category
        };

        updateIndex = null;
        document.querySelectorAll(".task-card").forEach((card) => {
            card.classList.add("editing");
        });
    }

    else{
        tasksArr.push(taskObj);
    }
    
    ui();
    form.reset();
});

function deleteTask(index){
    tasksArr.splice(index,1);

    ui();
}

function completeTask(index) {
    tasksArr[index].status = "completed";
    document.querySelectorAll(".task-card")[index].classList.add("completed");
    ui();
}

function editTask(index) {
    updateIndex = index;

    titleInput.value = tasksArr[index].title;
    categoryInput.value = tasksArr[index].category;

    document.querySelectorAll(".task-card")[index].classList.add("editing");
}

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = tasksArr.filter((task) => {
        task.toLowerCase().includes(value);
    });

    ui(filtered);
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        document.body.setAttribute("data-theme","dark");
    }
    else{
        document.body.setAttribute("data-theme","light");
    }

    console.log(document.body.dataset.theme);
});

clearAllBtn.add("click", () => {
    tasksArr = [];
    ui();
});

//Attribute vs Property

console.log(titleInput.value);  //currentValue
console.log(titleInput.getAttribute("value")); //original HTML value

// EVent Bubbling

const grandparent = document.querySelector("#grandparent");
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

child.addEventListener("click", () => {
    console.log("BetaJi (Bubbling)");
});

parent.addEventListener("click", () => {
    console.log("PapaJi (Bubbling)");
});

grandparent.addEventListener("click", () => {
    console.log("DadaJi (Bubbling)");
});


// BetaJi -> PapaJi -> DadaJi

//Event Capturing

child.addEventListener("click", () => {
    console.log("BetaJi (Capturing)");
},true);

parent.addEventListener("click", () => {
    console.log("PapaJi (Capturing)");
},true);

grandparent.addEventListener("click", () => {
    console.log("DadaJi (Capturing)");
},true);

//DadaJi -> PapaJi -> BetaJi
