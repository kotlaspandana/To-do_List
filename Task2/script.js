// Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  const email = document.querySelector("input[name='email']").value;
  //email pattern
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    e.preventDefault();
  }
});
// To-do Logic
function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (!task) return;
  const li = document.createElement("li");
  li.textContent = task;
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = () => li.remove();
  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
