
document.body.style.textAlign='center';
const div= document.querySelector("#Jokes");

const getDadJokes= async () => {
    try{
        const config = {headers:  {Accept : 'application/json'}}
        const res = await axios.get(`https://icanhazdadjoke.com/`,config);
        return res.data.joke;
    }catch(e){
        return "error";
    }
}

const button = document.querySelector('button');
button.addEventListener("click", async ()=>{
    const jokes = await getDadJokes();
    div.style.color="rgb(255,0,0)"
    div.style.textAlign='center'
    div.textContent=jokes;
})
