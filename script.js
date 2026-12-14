const names = ["세훈", "준서", "정훈", "사무엘"];
const members = document.getElementById("members");

names.forEach(name => {
  const div = document.createElement("div");
  div.className = "member";
  div.innerHTML = `
    <strong>${name}</strong>
    <button onclick="alert('${name} 출석!')">출석</button>
  `;
  members.appendChild(div);
});
