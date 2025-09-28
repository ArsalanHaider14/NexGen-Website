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

//JS for navigating to contact us page through get quote button
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".btn-getquote");

  buttons.forEach(button => {
    button.addEventListener("click", function () {
      const target = button.getAttribute("data-link");
      window.location.href = target;
    });
  });
});