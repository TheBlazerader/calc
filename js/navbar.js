const navbar = document.createElement('nav');
navbar.innerHTML = `
    <a class="logo" href="/">iBlooket.com</a>
    <div class="nav-toggle">
        <span></span><span></span><span></span>
    </div>
    <ul>
        <li><a href="/">Home</a></li>
        <li class="dropdown">
            <a href="#">Tools ▾</a>
            <ul class="dropdown-menu">
                <li><a href="/calculator">Calculator</a></li>
                <li><a href="/advanced-calculator">Advanced Calculator</a></li>
                <li><a href="/account-calculator">Account Calculator</a></li>
                <li><a href="/value-guide">Value Guide</a></li>
                <li><a href="/token-grinder">Daily Token Grinder</a></li>
            </ul>
        </li>
        <li class="dropdown">
            <a href="#">Games ▾</a>
            <ul class="dropdown-menu">
                <li><a href="https://games.iblooket.com/guess-the-blook">Guess the Blook</a></li>
            </ul>
        </li>
        <li><a href="/about">About</a></li>
        <li><a href="/pack-opener/">Pack Opener</a></li>
        <li><a href="/studio/" class="nav-studio">Studio</a></li>
    </ul>
`;
document.body.prepend(navbar);

const toggle = navbar.querySelector('.nav-toggle');
const menu = navbar.querySelector('ul');
toggle.addEventListener('click', () => menu.classList.toggle('open'));