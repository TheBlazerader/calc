import { allBlooks } from './packdata.js?v=10';

const splash = [
    "Blooket is Love. Blooket is Life.",
    "Manifesting a chroma.",
    "Just 500 more tokens...",
    "Next pack I'm getting a chroma",
    "I just pulled Rainbow Panda!",
    "Trading when?",
    "Bring back Contest of Candy!",
    "Also try Gimkit!",
    "Why do I keep getting uncommons?",
    "I'll stop after I get a chroma",
    "Factory workers deserve a raise",
    "Café customers are impossible.",
    "Anyone else saving for Halloween?",
    "The token economy is in shambles!",
    "Party pig didn't give me an invite...",
    "NO WAY I GOT A CHROMA",
    "What happened to MATH?",
    "I need Way More tokens...",
    "My friend got it first try.",
    "Can I have a free chroma?",
    "10000 tokens down the drain",
    "I like to Blooket Blooket",
    "I am the one who blooks.",
    "Eat. Sleep. Blooket. Repeat.",
    "I paused my pack opening to be here",
    "I miss Tower of Doom...",
    "Can I have a wise owl?",
    "Just one more pack...",
    "I guess there's no summer pack...",
    "Calc is short for calculator!",
    "Every blook has a story",
    "Who took all my gold?",
    "Now with more blooks!",
    "Please don't sell me",
    "Also try Inquiziti!"
];

const randomQuote = splash[Math.floor(Math.random() * splash.length)];
const randomBlook = allBlooks[Math.floor(Math.random() * allBlooks.length)];

const funny = document.createElement('div');
funny.className = 'funnyContainer';
funny.innerHTML = `
    <img id="splashBlook" src="${randomBlook.svg}" width="180" height="180" loading="lazy" draggable="false">
    <div>
        <p id="splashText">"${randomQuote}"</p>
        <p id="splashAuthor">- ${randomBlook.name}</p>
    </div>
`;

document.addEventListener('DOMContentLoaded', () => {
    const footer = document.querySelector('footer');
    if (footer) {
        document.body.insertBefore(funny, footer);
    } else {
        document.body.appendChild(funny);
    }
});