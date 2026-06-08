 let inputTask = document.querySelector("#inputTask");
  let addBtn = document.querySelector("#addBtn");
  let list = document.querySelector("#list");
  let text = document.querySelector("#text");
  let searchInput = document.querySelector("#searchInput");
  let now = new Date();
  let date = 
    now.getFullYear() + "/" +
    (now.getMonth()+1) + "/" +
    now.getDate();
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  let allBtn = document.querySelector("#allBtn");
  let unfinishedBtn = document.querySelector("#unfinishedBtn");
  let finishedBtn = document.querySelector("#finishedBtn");
  let priority = document.querySelector("#priority");
  let category = document.querySelector("#category");

  if (tasks === null) {
    tasks = [];
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks(data) {
    let html = data.map(function(task,index){
      let icon = "";
      if(task.priority === "high"){
        icon = "🔥";
      }
      else if(task.priority === "medium"){
        icon = "🟡";
      }
      else{
        icon = "🟢";
      }
      if(task.finished){
        return `
        <li class="${task.priority} task-card finished">
          [${task.category}]${icon}${task.text}(${task.priority})<br>
          ${task.date}
          <button onclick="deleteTask(${task.id})">刪除</button>
          <button onclick="finishTask(${task.id})">完成</button>
          <button onclick="editTask(${task.id})">編輯</button>
        </li>
      `;
      }
      else{
        return  `
        <li class="${task.priority} task-card">
          [${task.category}]${icon}${task.text}(${task.priority})<br>
          ${task.date}
          <button onclick="deleteTask(${task.id})">刪除</button>
          <button onclick="finishTask(${task.id})">完成</button>
          <button onclick="editTask(${task.id})">編輯</button>
        </li>
        `;
      }

    });
    
    if(data.length === 0){
      list.innerHTML=`
        <li style="color:gray">目前沒有代辦事項</li>
      `;
      return;
    }
    list.innerHTML = html.join("");

    
    text.innerText = "目前" + data.length + "項";
    
  }

  function deleteTask(id) {
    tasks = tasks.filter(function(task){
      return task.id !== id;
    });
    saveTasks();
    renderTasks(tasks);
    updateStats();
  }

  function finishTask(id) {
    tasks = tasks.map(function(task){
      if(task.id === id){
        task.finished = !task.finished;
      }
      return task;
    });
    renderTasks(tasks);
    updateStats();
    saveTasks();
  }

  addBtn.addEventListener("click", function() {
    let task = inputTask.value;

    if (task !== "") {
      tasks.unshift({
        id:Date.now(),
        text:task,
        finished:false,
        date:date,
        priority:priority.value,
        category:category.value
      });
      saveTasks();
      renderTasks(tasks);
      updateStats();
      inputTask.value = "";
    }
  });

  searchInput.addEventListener("input",function(){
    searchTasks();
  });

  function showFinished(){
    let finishedTasks = tasks.filter(function(task){
      return task.finished === true;
    });
    renderTasks(finishedTasks);
    setActiveButton(finishedBtn);
  }

  function showUnfinished(){
    let UnfinishedTasks = tasks.filter(function(task){
      return task.finished === false;
    });
    renderTasks(UnfinishedTasks);
    setActiveButton(unfinishedBtn);
  }

  function showAll(){
    renderTasks(tasks);
    setActiveButton(allBtn);
  }

  function searchTasks(){
    let keyword = searchInput.value;
    let result = tasks.filter(function(task){
      return task.text.includes(keyword);
    });
    renderTasks(result);
  }

  function editTask(id){
    let newText = prompt("請輸入新內容");
    if(newText !== ""){
      tasks = tasks.map(function(task){
        if(task.id === id){
          task.text = newText;
        }
        return task;
      });
    saveTasks();
    renderTasks(tasks);
    }
  }

  function updateStats(){
    let finishedTasks = tasks.filter(function(task){
      return task.finished === true;
    });

    let UnfinishedTasks = tasks.filter(function(task){
      return task.finished === false;
    });

    text.innerHTML=`
      總共:${tasks.length}項
      <br>
      已完成:${finishedTasks.length}項
      <br>
      未完成:${UnfinishedTasks.length}項
      `;
  }

  function clearFinished(){
    tasks = tasks.filter(function(task){
      return task.finished === false;
    });

    saveTasks();
    renderTasks(tasks);
    updateStats();
  }

  function setActiveButton(activeBtn){
    allBtn.classList.remove("active");
    unfinishedBtn.classList.remove("active");
    finishedBtn.classList.remove("active");
    activeBtn.classList.add("active");
  }

  allBtn.addEventListener("click",function(){
    showAll();
  });
  finishedBtn.addEventListener("click",function(){
    showFinished();
  });
  unfinishedBtn.addEventListener("click",function(){
    showUnfinished();
  });

  inputTask.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
      addBtn.click();
    }
  });

  function showWork(){
    let result = tasks.filter(function(task){
      return task.category === "工作";
    });
    renderTasks(result);
  }

  
  renderTasks(tasks);