import { tools } from './tools-data.js';

export function renderAlsoTry(currentId, container, count = 2) {
  const others = tools.filter(t => t.id !== currentId);

  // shuffle so it's not always the same order/pick
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }

  const picks = others.slice(0, count);

  container.innerHTML = `
    <h2>Also Try</h2>
    <div class="also-try-cards">
      ${picks.map(t => `
        <div class="also-try-card">
          <div class="also-try-icon">${t.icon}</div>
          <h3>${t.name}</h3>
          <p>${t.description}</p>
          <a class="btn cyan" href="${t.url}">Try it</a>
        </div>
      `).join('')}
    </div>
  `;
}