const boton_portfolio = document.getElementById('rectangulo-verde');
let contador = 0;

boton_portfolio.addEventListener('click', ()=>{
    window.location.href = "pages/proyects.html"
    contador= contador+1;
    console.log("Clicks a mi portfolio: ",contador);
    
})