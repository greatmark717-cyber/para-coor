// Auto-update time
function updateTime() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  
  document.getElementById("time").textContent = 
    now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

setInterval(updateTime, 1000);
updateTime();

const modal = document.getElementById("emailModal");
const openBtn = document.getElementById("openEmailModal");
const closeBtn = document.getElementById("closeEmailModal");

openBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};