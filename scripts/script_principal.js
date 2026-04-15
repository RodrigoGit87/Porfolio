const boton_git = document.getElementById('icon-git');
const boton_linkedin = document.getElementById('icon-linked');

//Recuperar contadores de localStorage o iniciar en 0 si no existen
let contadorG = parseInt(localStorage.getItem('contadorGit')) || 0;
let contadorL = parseInt(localStorage.getItem('contadorLinkedin')) || 0;

console.log("Contadores cargados -> Git:", contadorG, "| Linkedin:", contadorL);

boton_git.addEventListener('click', () => {
    contadorG++;
    localStorage.setItem('contadorGit', contadorG);
    console.log("Clicks a mi Github: ", contadorG);
});

boton_linkedin.addEventListener('click', () => {
    contadorL++;
    localStorage.setItem('contadorLinkedin', contadorL);
    console.log("Clicks a mi perfil Linkedin: ", contadorL);
});
