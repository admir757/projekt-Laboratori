const input = document.getElementById("fjalkalimi");
const butoni = document.getElementById("butoniSyri");

butoni.addEventListener("click", function(){
    const eshteFshehur = input.type === "password";
    input.type = eshteFshehur ? "text" : "password";
    butoni.textContent = eshteFshehur ? "🙈" : "👁";
});