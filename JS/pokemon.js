const section = document.querySelector('section');
const img = document.createElement('img');

const url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'

for(let i=1;i<=151;i++){
    const pokemon = document.createElement('span');
    const label = document.createElement('span');
    label.innerText = `#${i}`;
    const img = document.createElement('img');
    img.src= `${url}${i}.png`;
    pokemon.appendChild(img);
    pokemon.appendChild(label);
    section.appendChild(pokemon);
}