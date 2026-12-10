// const container = document.querySelector('#container')
const form = document.querySelector('form')
// const result = document.querySelector('#result')
const remaining = document.querySelector('#remaining')
const previous = document.querySelector('#previous')
const message = document.querySelector('#message')
const newGame = document.querySelector('#newGame')
const submit = document.querySelector('#submit')
const input = document.querySelector('#guess')

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 10;
let guesses = [];

// console.log(randomNumber); 
form.addEventListener('submit',function(e){
    e.preventDefault()
    const number = parseInt(document.querySelector('#guess').value)

    if (isNaN(number) || number<1 || number>100){
        message.innerHTML = "Enter a value between 1 to 100."
        return;

    }
    guesses.push(number);
    previous.innerHTML = guesses.join(', ');

    attempts--;
    previous.innerHTML = attempts;
 


    if(randomNumber > number){
        message.innerHTML = "HIGHER!!"
    }
    else if(randomNumber < number || isNaN(number)){
        message.innerHTML = "LOWER!!"
    }
    else{
        message.innerHTML = " congoooo U WON!!!!!"
        input.disabled = true;
        submit.disabled= true;
    }

    if (attempts === 0 && number !== randomNumber){
        message.innerHTML=`GameOver ! Number was ${randomNumber}`
        input.disabled = true;
        submit.disabled = true;
    }


})

// NEW GAME 

newGame.addEventListener('click', function(){
    randomNumber= Math.floor(Math.random()*100)+1;
    attempts = 10
    guesses=[]
    remaining.innerHTML = attempts;
    previous.innerHTML = '';
    message.innerHTML = 'Start Guessing !!';

    input.disabled = false;
    submit.disabled = false;
    input.value='';
    console.log(randomNumber)
});