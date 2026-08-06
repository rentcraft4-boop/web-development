const button = document.querySelector('button');
const h1 = document.querySelector('h1');
button.addEventListener('click', function(){
    let value1= Math.floor(Math.random()*255);
    let value2= Math.floor(Math.random()*255);
    let value3= Math.floor(Math.random()*255);
    document.body.style.backgroundColor = `rgb(${value1},${value2},${value3})`;
    h1.innerText= `rgb(${value1},${value2},${value3})`;
})