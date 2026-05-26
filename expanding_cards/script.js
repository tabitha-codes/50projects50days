const panels = document.querySelectorAll(".panel"); // this selects all elements with the class "panel" and stores them in a variable called panels

panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    removeActiveClasses(); // this calls the function removeActiveClasses when a panel is clicked
    panel.classList.add("active"); // this adds the class "active" to the panel that was clicked
  });
});

function removeActiveClasses() {
  panels.forEach((panel) => {
    panel.classList.remove("active"); // this removes the class "active" from all panels
  });
}
