function showSidebar() {
   const sidebar = document.querySelector(".nav-mobile");
   sidebar.classList.add("active");
   document.addEventListener("click", handleOutsideClick);
}
function hideSidebar() {
   const sidebar = document.querySelector(".nav-mobile");
   sidebar.classList.remove("active");
   document.removeEventListener("click", handleOutsideClick);
}
function handleOutsideClick(event) {
   const sidebar = document.querySelector(".nav-mobile");
   const toggleBtn = document.querySelector(".menu-toggle");
   
   if(!sidebar.contains(event.target) && !toggleBtn.contains(event.target)) {
       hideSidebar();
   }
}
//JS for navigating to form through get quote button
document.addEventListener("DOMContentLoaded", function () {
  const scrollBtn = document.getElementById("btn-getquote");
  const targetDiv = document.getElementById("form");

  scrollBtn.addEventListener("click", function () {
    targetDiv.scrollIntoView({ behavior: "smooth" });
  });
});