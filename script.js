const taskCount = document.getElementById("taskCount");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");

addBtn.addEventListener("click", function () {

    const task = taskInput.value;

    if (task === "") {
        return;
    }

    const li = document.createElement("li");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    li.textContent = task;
    li.prepend(checkbox);
   checkbox.addEventListener("change", function() {

    if (checkbox.checked) {

        li.classList.add("completed");

    } else {

        li.classList.remove("completed");

    }

});


    const button = document.createElement("button");


    button.textContent = "🗑️";

    button.addEventListener("click", function (event) {

        event.stopPropagation();

        li.remove();

        taskCount.textContent =
            "Total Tasks: " + taskList.children.length;
    });

    li.appendChild(button);

    taskList.appendChild(li);

    taskCount.textContent =
        "Total Tasks: " + taskList.children.length;

    taskInput.value = "";
});
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});
clearBtn.addEventListener("click", function () {

    taskList.innerHTML = "";

    taskCount.textContent = "Total Tasks: 0";

});