const boxConfig = [
  { color: "red", width: "33.33%" },
  { color: "green", width: "33.33%" },
  { color: "blue", width: "33.33%" },
  { color: "yellow", width: "50%" },
  { color: "orange", width: "50%" },
  { color: "purple", width: "70%" },
  { color: "pink", width: "30%" },
  { color: "cyan", width: "30%" },
  { color: "black", width: "50%" },
  { color: "gray", width: "10%" },
];

const container = document.querySelector(".container");

boxConfig.forEach((box) => {
  const div = document.createElement("div");
  div.classList.add("box");
  div.style.backgroundColor = box.color;
  div.style.width = box.width;
  container.appendChild(div);
});

container.addEventListener("click", (event) => {
  const box = event.target.closest(".box");
  if (!box) return;

  alert(`You clicked the ${box.style.backgroundColor} box!`);
});
