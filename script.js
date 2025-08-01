function showPage(id) {
  document.getElementById("mainMenu").classList.add("hidden");
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  loadData();
}

function goBack() {
  document.getElementById("mainMenu").classList.remove("hidden");
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
}

function saveBirthday() {
  const name = document.getElementById('bname').value;
  const date = document.getElementById('bdate').value;
  let index = document.getElementById('bname').dataset.editing;
  const birthdays = JSON.parse(localStorage.getItem('birthdays') || '[]');

  if (name && date) {
    if (index !== undefined && index !== "") {
      birthdays[index] = { name, date };
    } else {
      birthdays.push({ name, date });
    }
    localStorage.setItem('birthdays', JSON.stringify(birthdays));
    document.getElementById('bname').value = '';
    document.getElementById('bdate').value = '';
    document.getElementById('bname').dataset.editing = '';
    loadData();
  }
}

function editBirthday(index) {
  const birthdays = JSON.parse(localStorage.getItem('birthdays') || '[]');
  document.getElementById('bname').value = birthdays[index].name;
  document.getElementById('bdate').value = birthdays[index].date;
  document.getElementById('bname').dataset.editing = index;
}

function deleteBirthday(index) {
  const birthdays = JSON.parse(localStorage.getItem('birthdays') || '[]');
  birthdays.splice(index, 1);
  localStorage.setItem('birthdays', JSON.stringify(birthdays));
  loadData();
}

function savePeriod() {
  const date = document.getElementById('pdate').value;
  const periods = JSON.parse(localStorage.getItem('periods') || '[]');
  if (date) {
    periods.push({ date });
    localStorage.setItem('periods', JSON.stringify(periods));
    document.getElementById('pdate').value = '';
    loadData();
  }
}

function deletePeriod(index) {
  const periods = JSON.parse(localStorage.getItem('periods') || '[]');
  periods.splice(index, 1);
  localStorage.setItem('periods', JSON.stringify(periods));
  loadData();
}

function saveTask() {
  const task = document.getElementById('task').value;
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  if (task) {
    tasks.push({ task });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    document.getElementById('task').value = '';
    loadData();
  }
}

function finishTask(index) {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  loadData();
}

function loadData() {
  const birthdays = JSON.parse(localStorage.getItem('birthdays') || '[]');
  const bTable = document.getElementById('birthdayTable');
  bTable.innerHTML = birthdays.length ? '<tr><th>Name</th><th>Date</th><th>Actions</th></tr>' +
    birthdays.map((b, i) => `<tr><td>${b.name}</td><td>${b.date}</td><td>
    <button onclick="editBirthday(${i})">Edit</button>
    <button onclick="deleteBirthday(${i})">Delete</button>
    </td></tr>`).join('') : '';

  const periods = JSON.parse(localStorage.getItem('periods') || '[]');
  const pTable = document.getElementById('periodTable');
  pTable.innerHTML = periods.length ? '<tr><th>Date</th><th>Actions</th></tr>' +
    periods.map((p, i) => `<tr><td>${p.date}</td><td>
    <button onclick="deletePeriod(${i})">Delete</button></td></tr>`).join('') : '';

  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const tTable = document.getElementById('taskTable');
  tTable.innerHTML = tasks.length ? '<tr><th>Exercise</th><th>Actions</th></tr>' +
    tasks.map((t, i) => `<tr><td>${t.task}</td><td>
    <button onclick="finishTask(${i})">Finished</button></td></tr>`).join('') : '';
}

window.onload = loadData;