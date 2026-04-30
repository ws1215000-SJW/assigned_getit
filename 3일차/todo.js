let tasks = [];

document.getElementById("addBtn").addEventListener("click", () => {
  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return; // 빈 값 방지

  tasks.push(input.value);
  input.value = "";
  render();
});

const render = () => {
  const list = document.getElementById("taskList");
  list.innerHTML = ""; // 초기화
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);

    //완료 상태 추가하기
    li.onclick = () => {
        li.style.textDecoration = "line-through";
    }
    
    const dele = document.createElement("button");
    dele.textContent = "X";
    li.appendChild(dele);

    dele.onclick = (e) => { //list, btn 중복 -> 방지 코드
        e.stopPropagation();
        tasks.splice(index, 1);
        render();
    }

  });
};