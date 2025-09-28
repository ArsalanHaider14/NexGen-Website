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


//JS for navigating to services page through All Service button
document.addEventListener("DOMContentLoaded", function () {
  const servicesBtn = document.getElementById("btn-service");
  servicesBtn.addEventListener("click", function () {
    window.location.href = "/services/services.html";
  });
});

//JS for navigating to about section through learn more button
document.addEventListener("DOMContentLoaded", function () {
  const scrollBtn = document.getElementById("btn-learnmore");
  const targetDiv = document.getElementById("about");

  scrollBtn.addEventListener("click", function () {
    targetDiv.scrollIntoView({ behavior: "smooth" });
  });
});
