let addBtn = document.querySelector('#addBtn');

addBtn.addEventListener("click", function () {
    let inputTxt = document.getElementById('inputTxt').value;
    let listContainer = document.getElementById('listcontainer');

    if (inputTxt !== "") {
        // Create new task element
        let newTask = document.createElement('li');


        let taskText = document.createElement('span');
        taskText.textContent = inputTxt;

        //  Create remove button
        let removeBtn = document.createElement('button');
        removeBtn.textContent = "x";

        // Add click listener to remove the task
        removeBtn.addEventListener("click", function () {
            newTask.remove();
        });

        //create completed button
        let completedBtn = document.createElement('button');
        completedBtn.textContent = "✔️";

        // add click listener to completed button

        completedBtn.addEventListener('click', function () {
            taskText.classList.toggle('completed');
        })

        //append the completed btn to task and container
        newTask.appendChild(taskText);
        newTask.appendChild(completedBtn);


        // Append remove button to the task
        newTask.appendChild(removeBtn);

        // Append task to the container
        listContainer.appendChild(newTask);

    }

    document.getElementById('inputTxt').value = "";
});



let inputTxtElement = document.getElementById('inputTxt');

inputTxtElement.addEventListener('keydown', function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addBtn.click();
    }
});