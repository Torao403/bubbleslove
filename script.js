const messages = [
    "Te amo Mucho ❤️",
    "Hoy te elijo a ti para estar en mi vida⭐",
    "Te elijo cada día consciente y libremente 💕",
    "Sólo porqué vagué por el desierto, hasta que te encontré 🥰",
    "Me diste cobijo bajo una palmera, y me diste de beber 🐾",
    "Si algo no sale bien,  seras mi constante 😍",
    "Eres lo mejor que me ha pasado 🥺",
    "Cada momento contigo es mágico ✨",
    "Mi amor no será un problema jamás, El problema jamas ",
    "Mi corazon es tuyo 💘",
];

function createTextBubble() {
    const bubble = document.createElement("div");
    bubble.className = "text-bubble";
    bubble.innerText = messages[Math.floor(Math.random() * messages.length )];

    const left = Math.random() * 80 + 10;
    const top = Math.random() * 80 + 10;

    bubble.style.position = "absolute";
    bubble.style.left = left + "vw";
    bubble.style.top = top + "vh";

    const container = document.getElementById("bubble-text");
    container.appendChild(bubble);

    setTimeout( () => {
        const rect = bubble.getBoundingClientRect();

        if (rect.right > window.innerWidth){
            const newLeft = window.innerWidth - rect.width - 10;
            bubble.style.left = `${newLeft}px`
        }

        if (rect.bottom > window.innerHeight) {
            const newTop = window.innerHeight - rect.height - 10;
            bubble.style.top = `${newTop}px`
        }

        if(rect.left < 0){
            bubble.style.left = "10px";   
        }

        if(rect.top < 0){
            bubble.style.top = "10px";
        }
    }, 10);

    setTimeout(()=> {
        bubble.remove();
    }, 8000);
} 

setInterval(createTextBubble, 500);


document.addEventListener('DOMContentLoaded', function (){
    const audio = document.getElementById('myAudio');

    function unmuteAndPlay(){
        audio.muted = false;
        audio.play().catch(e=> console.log("Error al reproducir:", e))
    }

    document.body.addEventListener('click', unmuteAndPlay);
    document.body.addEventListener('touchstart', unmuteAndPlay);

    audio.play().catch(e => {
        console.log('Autoplay Bloqueado, esperando interaccion del usuario')
    })
})