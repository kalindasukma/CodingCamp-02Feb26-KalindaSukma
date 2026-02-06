const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const todoTable = document.getElementById("todoTable");
const filterSelect = document.getElementById("filterSelect");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const errorMsg = document.getElementById("errorMsg");

addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAll);
filterSelect.addEventListener("change", filterTodo);

function addTodo() {
  if (todoInput.value === "" || dateInput.value === "") {
    errorMsg.textContent = "Please fill all fields!";
    return;
  }

  errorMsg.textContent = "";

  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td>${todoInput.value}</td>
    <td>${dateInput.value}</td>
    <td class="status">Uncompleted</td>
    <td>
      <button class="doneBtn">Done</button>
      <button class="deleteBtn">Delete</button>
    </td>
  `;

  todoTable.appendChild(tr);

  todoInput.value = "";
  dateInput.value = "";

  const doneBtn = tr.querySelector(".doneBtn");
  const deleteBtn = tr.querySelector(".deleteBtn");

  doneBtn.addEventListener("click", function () {
    tr.classList.toggle("completed");
    tr.querySelector(".status").textContent =
      tr.classList.contains("completed") ? "Completed" : "Uncompleted";
  });

  deleteBtn.addEventListener("click", function () {
    tr.remove();
  });
}

function deleteAll() {
  todoTable.innerHTML = `
    <tr id="noTask">
      <td colspan="4">No task found</td>
    </tr>
  `;
}

function filterTodo() {
  const rows = todoTable.querySelectorAll("tr");

  rows.forEach(row => {
    if (row.id === "noTask") return;

    switch (filterSelect.value) {
      case "completed":
        row.style.display = row.classList.contains("completed") ? "" : "none";
        break;
      case "uncompleted":
        row.style.display = !row.classList.contains("completed") ? "" : "none";
        break;
      default:
        row.style.display = "";
    }
  });
}
