const joke= require('give-me-a-joke');

joke.getRandomDadJoke(function(joke){
    console.log("Dad jokes: ",joke);
})
