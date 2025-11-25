function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = taskInput.value;

    li.onclick = function() {
        this.remove();
    };

    taskList.appendChild(li);
    taskInput.value = "";
}
