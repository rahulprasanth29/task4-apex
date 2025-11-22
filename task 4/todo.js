/* todo.js */
const TASKS_KEY = 'task4_tasks_v1';
let tasks = JSON.parse(localStorage.getItem(TASKS_KEY)) || [];

function renderTasks(){
  const list = document.getElementById('taskList');
  if(!list) return;
  list.innerHTML = '';
  tasks.forEach((t, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${escapeHtml(t.text)}</strong>
        <div style="font-size:.85rem;color:#475569">${t.priority}</div>
      </div>
      <div>
        <button class="btn outline" onclick="toggleDone(${idx})">${t.done ? 'Undo' : 'Done'}</button>
        <button class="btn" style="margin-left:8px;background:#d11" onclick="deleteTask(${idx})">Delete</button>
      </div>`;
    if(t.done) li.style.opacity = '0.6';
    list.appendChild(li);
  });
}

function addTask(){
  const input = document.getElementById('taskInput');
  const priority = document.getElementById('prioritySelect');
  if(!input || !priority) return;
  const text = input.value.trim();
  if(!text) return;
  tasks.push({ text, priority: priority.value, done:false, created: Date.now() });
  saveAndRender();
  input.value = '';
}

function toggleDone(idx){
  tasks[idx].done = !tasks[idx].done;
  saveAndRender();
}

function deleteTask(idx){
  tasks.splice(idx,1);
  saveAndRender();
}

function clearAll(){
  if(!confirm('Clear all tasks?')) return;
  tasks = [];
  saveAndRender();
}

function saveAndRender(){
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  renderTasks();
}

/* small escape helper to prevent HTML injection */
function escapeHtml(s){ return s.replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]); }

document.addEventListener('DOMContentLoaded', renderTasks);
