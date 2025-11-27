//vanilla js
const icono = document.querySelector('.icono')

function cambiarColor(){
  document.body.classList.toggle('oscuro')
   if(document.body.classList.contains('oscuro')){
    icono.classList.remove('fa-sun')
    icono.classList.add('fa-moon')
   }else{
    icono.classList.remove('fa-moon')
    icono.classList.add('fa-sun')
   }
}