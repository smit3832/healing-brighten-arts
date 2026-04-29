function openDoors() { 
    const doors = document.querySelector('.doors'); 
    const fade = document.getElementById('fade'); 

    // open doors 
    doors.classList.add('open'); 

    // fade to black 
    setTimeout(() => { 
        fade.classList.add('active'); 
    }, 1000); 

    // switch to next room 
    setTimeout(() => { 
        document.getElementById('home').classList.remove('active'); 
        document.getElementById('room').classList.add('active'); 
        fade.classList.remove('active'); 
    }, 3000); 
} 
function openGame() {
    const fade = document.getElementById('fade');

    fade.classList.add('active');

    setTimeout(() => {
        window.location.href = "game.html";
    }, 1500);

}