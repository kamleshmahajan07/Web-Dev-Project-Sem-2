// Simple JavaScript to add interactivity
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".menu-item");
  
  items.forEach(item => {
    item.addEventListener("click", () => {
      alert("You selected: " + item.querySelector("span").innerText);
    });
  });
});
