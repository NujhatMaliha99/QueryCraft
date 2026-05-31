const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.page;

    navButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    pages.forEach((page) => {
      page.classList.toggle("active", page.id === target);
    });
  });
});
