const quoteContainer = document.getElementById('quote-container');
const quoteText = document.getElementById('quoteText');
console.log(quoteText)
const quoteAuthor = document.getElementById('quoteAuthor');
const quoteBtn = document.getElementById('quoteBtn');

quoteBtn.addEventListener('click', function () {
    fetch('https://dummyjson.com/quotes/random')
        .then(response => response.json())
        .then(data => {
            console.log(data)
            quoteText.innerText = data.quote;
            quoteAuthor.innerText = '- ' + data.author;
        })
        .catch(error => {
            quoteText.innerText = "Sorry, could not fetch quote right now 😟";
            quoteAuthor.innerText = "";
        });
});