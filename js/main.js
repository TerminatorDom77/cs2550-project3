let toggleTheme = document.getElementById("toggle-theme");
toggleTheme.addEventListener("click", () => {
    if (document.querySelectorAll("link").length == 1){
        let theme = document.createElement("link");
        theme.rel = "stylesheet";
        theme.type = "text/css";
        theme.href = "css/theme.css";
        document.head.appendChild(theme);
    }else {
        let theme = document.querySelectorAll("link")[1];
        document.head.removeChild(theme);
    }
    
});
let tactics = document.querySelectorAll(".tactic")
for (let tactic of tactics){
    tactic.addEventListener("click", () => {
        let hiddenText = tactic.querySelector(".hidden-tactic");
        hiddenText.style.display = (hiddenText.style.display === "none") ? "inline" : "none";
    });
}