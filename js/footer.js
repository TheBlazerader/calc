document.addEventListener('DOMContentLoaded', function() {
    const footer = document.createElement('footer');
    footer.innerHTML = `
        <p>
            <a href="mailto:contact@iblooket.com">Contact</a> |
            <a href="/about">About</a> |
            <a href="/terms">Terms of Use</a> |
            <a href="/privacy-policy">Privacy Policy</a>
        </p>
        <p>Copyright © <span class="year"></span> iBlooket | iBlooket is not associated with Blooket LLC</p>
    `;
    document.body.appendChild(footer);

    // 👇 Add this right here
    const observer = new MutationObserver(() => {
        if (document.body.lastElementChild !== footer) {
            document.body.appendChild(footer);
        }
    });
    observer.observe(document.body, { childList: true });

    // Set year
    footer.querySelector('.year').textContent = new Date().getFullYear();
});

document.querySelectorAll('h1').forEach(h1 => {
    h1.style.cursor = 'pointer';
    h1.addEventListener('click', () => {
        window.location.href = '/';
    });
});