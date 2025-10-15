let tactics = document.querySelectorAll(".tactic")
for (let tactic of tactics){
    tactic.addEventListener("click", () => {
        let hiddenText = tactic.querySelector(".hidden-tactic");
        hiddenText.style.display = (hiddenText.style.display === "none") ? "inline" : "none";
    });
}