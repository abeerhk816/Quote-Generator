let btn =document.querySelector('.newquote');
let quote=document.querySelector('.para');
let person = document.querySelector('.header');

const quotes = [
    {
      quote: "The best way to get started is to quit talking and begin doing.",
      person: "Walt Disney"
    },
    {
      quote: "Don’t let yesterday take up too much of today.",
      person: "Will Rogers"
    },
    {
      quote: "It’s not whether you get knocked down, it’s whether you get up.",
      person: "Vince Lombardi"
    },
    {
      quote: "If you are working on something exciting, it will keep you motivated.",
      person: "Steve Jobs"
    },
    {
      quote: "Success is not in what you have, but who you are.",
      person: "Bo Bennett"
    },
    {
      quote: "Act as if what you do makes a difference. It does.",
      person: "William James"
    },
    {
      quote: "Quality is not an act, it is a habit.",
      person: "Aristotle"
    },
    {
      quote: "Happiness depends upon ourselves.",
      person: "Aristotle"
    },
    {
      quote: "I never dreamed about success, I worked for it.",
      person: "Estee Lauder"
    },
    {
      quote: "Do the very best you can; and keep doing so until the end.",
      person: "Abraham Lincoln"
    }
  ];
  
  btn.addEventListener('click', function(){
    let random=Math.floor(Math.random()*quotes.length);

    quote.innerText=quotes[random].quote;
    person.innerText=quotes[random].person;
    
  })