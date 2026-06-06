const darkBtn =
document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});
const cards = document.querySelectorAll(".skill-card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        let pos = card.getBoundingClientRect().top;

        if(pos < window.innerHeight - 100){
            card.classList.add("show");
        }

    });

});