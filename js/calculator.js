import { renderAlsoTry } from './also-try.js';
renderAlsoTry('calculator', document.getElementById('alsoTry'));

import { packs, packStats } from './packdata.js?v=10';

const tokenInput      = document.getElementById('tokenAmount');
const calculateBtn    = document.getElementById('calculateBtn');
const simulateBtn     = document.getElementById('simulateBtn');
const resellToggle    = document.querySelector('.switch input[type="checkbox"]');
const modalOverlay    = document.getElementById('modalOverlay');
const modalClose      = document.getElementById('modalClose');
const modalTitle      = document.getElementById('modalTitle');
const modalBody       = document.getElementById('modalBody');
const modal           = document.getElementById('resultsModal');
const packPickerBtn   = document.getElementById('packPickerBtn');
const packModalOverlay = document.getElementById('packModalOverlay');
const packModalClose  = document.getElementById('packModalClose');
const packGrid        = document.getElementById('packGrid');

// ── PACK PICKER ───────────────────────────────────────────────
let selectedPackName = Object.keys(packs)[0];

function updatePackPickerBtn() {
    packPickerBtn.innerHTML = `${selectedPackName} Pack <span class="pack-picker-divider">|</span><span class="pack-picker-price"><img src="/media/token.svg" alt="Tokens">${packs[selectedPackName].price}</span>`;
}

function openPackModal() {
    packModalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closePackModal() {
    packModalOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

Object.entries(packs).forEach(([packName, pack]) => {
    const tile = document.createElement('div');
    tile.className = 'pack-tile';
    tile.style.background = pack.bg;
    tile.innerHTML = `
        <img class="pack-tile-art" src="${pack.png}" alt="${packName}">
        <span class="pack-tile-label"><img src="/media/token.svg" alt="Tokens">${pack.price}</span>
    `;
    tile.addEventListener('click', () => {
        selectedPackName = packName;
        updatePackPickerBtn();
        closePackModal();
    });
    packGrid.appendChild(tile);
});

packPickerBtn.addEventListener('click', openPackModal);
packModalClose.addEventListener('click', closePackModal);
packModalOverlay.addEventListener('click', e => {
    if (e.target === packModalOverlay) closePackModal();
});

updatePackPickerBtn();

// ── MODAL HELPERS ─────────────────────────────────────────────
function openModal(title, html, bg) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    modalTitle.innerHTML = title;
    modalBody.innerHTML = html;
    modal.style.background = bg;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;
}

function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
});

// ── SHARED HELPERS ────────────────────────────────────────────
function statCard(label, value, extraClass = '', icon = false) {
    return `
        <div class="modal-stat ${extraClass}">
            <div class="stat-label">${label}</div>
            <div class="stat-value">${icon ? '<img src="/media/token.svg" alt="Tokens" class="stat-value-icon">' : ''}${value}</div>
        </div>`;
}

const slugify = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

function blookCard(blook, subtitle, linkName = blook.name, defaultChance = '') {
    return `
        <a class="blook-row" href="/advanced-calculator?blook=${slugify(linkName)}">
            <img src="${blook.svg}" alt="${blook.name}" onerror="this.style.display='none'">
            <div class="blook-info">
                <div class="blook-name">${blook.name}</div>
                <div class="blook-sub">${subtitle}</div>
            </div>
            <div class="blook-rarity-col">
                <span class="rarity-tag rarity-${blook.rarity}">${blook.rarity}</span>
                ${defaultChance ? `<span class="blook-default-chance">${defaultChance}</span>` : ''}
            </div>
        </a>`;
}

// ── CALCULATE ─────────────────────────────────────────────────
function calculate() {
    const resell    = resellToggle.checked;
    const packName  = selectedPackName;
    const pack      = packs[packName];

    const totalDropRate = pack.blooks.reduce((sum, b) => sum + b.dropRate, 0);

    // Average sell value across all blooks in the pack
    const avgSellAll = pack.blooks.reduce((sum, b) => {
        return sum + b.sellPrice * (b.dropRate / totalDropRate);
    }, 0);

    // Effective cost per pack when reselling:
    // For each blook, the effective cost excludes that blook's sell value
    // from the average, then subtracts the remaining average from pack price
    function effectiveCost(blook) {
        if (!resell) return pack.price;
        // Average sell value of all OTHER blooks (excluding this one)
        const otherTotal = pack.blooks
            .filter(b => b.name !== blook.name)
            .reduce((sum, b) => sum + b.sellPrice * (b.dropRate / totalDropRate), 0);
        // Renormalize to account for removed blook's probability
        const otherDropRate = pack.blooks
            .filter(b => b.name !== blook.name)
            .reduce((sum, b) => sum + b.dropRate, 0);
        const avgSellOthers = pack.blooks
            .filter(b => b.name !== blook.name)
            .reduce((sum, b) => sum + b.sellPrice * (b.dropRate / otherDropRate), 0);
        return pack.price - avgSellOthers;
    }

    // With resell, each pack opening returns avgSellAll tokens back
    // so effective token consumption per pack is pack.price - avgSellAll
    const netCostPerPack = resell ? pack.price - avgSellAll : pack.price;
    const tokens = parseInt(tokenInput.value);

    // How many packs can we open?
    // With resell, tokens replenish each opening so we simulate iteratively
    let openings = 0;
    let tokensRemaining = tokens;
    if (resell) {
        // Each pack costs pack.price but returns avgSellAll on average
        // So net drain per pack is netCostPerPack
        // But we need at least pack.price to open a pack each time
        let pool = tokens;
        while (pool >= pack.price) {
            pool -= pack.price;
            pool += avgSellAll;
            openings++;
            // Safety cap to avoid infinite loop if resell covers full cost
            if (openings > 1_000_000) break;
        }
        tokensRemaining = Math.round(pool);
    } else {
        openings = Math.floor(tokens / pack.price);
        tokensRemaining = tokens - openings * pack.price;
    }

    const tokensSpent    = tokens - tokensRemaining + (resell ? Math.round(avgSellAll * openings) : 0);
    const expectedReturn = resell ? Math.round(avgSellAll * openings) : 0;
    const netSpent       = tokens - tokensRemaining;
    const isPositive     = tokensRemaining >= tokens;

    const rarityOrder = ['Chroma', 'Legendary', 'Epic', 'Rare', 'Uncommon'];

    const bestLikelyBlook = (() => {
        const eligible = pack.blooks.filter(b => {
            const prob = b.dropRate / totalDropRate;
            const atLeastOnce = 1 - Math.pow(1 - prob, openings);
            return atLeastOnce >= 0.5;
        });

        if (eligible.length === 0) return 'None';

        eligible.sort((a, b) =>
            rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity)
        );

        return eligible[0].name;
    })();

    const statsHtml = `
        <div class="modal-stats">
            ${statCard('Tokens', tokens.toLocaleString(), '', true)}
            ${statCard('Packs Opened', openings.toLocaleString())}
            ${resell ? statCard('Total Resell Value', expectedReturn.toLocaleString() + ' tokens') : ''}
            ${statCard('Best Likely Blook', bestLikelyBlook)}
        </div>`;

    const blooksHtml = pack.blooks
        .map(b => {
            const prob        = b.dropRate / totalDropRate;
            const atLeastOnce = (1 - Math.pow(1 - prob, openings)) * 100;
            const expected    = (prob * openings).toFixed(1);
            const subtitle = `<b>${atLeastOnce.toFixed(2)}%</b> chance | ~<b>${expected}</b> expected`;
            return blookCard(b, subtitle, b.name, `${(prob * 100).toFixed(2)}%`);
        })
        .join('');

    setTimeout(() => {
        openModal(
            `${packName} Pack — Calculate${resell ? ' (Resell On)' : ''}`,
            statsHtml + `<div class="blook-grid">${blooksHtml}</div>`,
            pack.bg
        );
    }, 500);
}

// ── SIMULATE ──────────────────────────────────────────────────
function simulate() {
    const resell   = resellToggle.checked;
    const packName = selectedPackName;
    const pack     = packs[packName];
    const tokens   = parseInt(tokenInput.value);

    const totalDropRate = pack.blooks.reduce((sum, b) => sum + b.dropRate, 0);

    const counts = {};
    let pool     = tokens;
    let openings = 0;
    let totalResellEarned = 0;

    while (pool >= pack.price) {
        pool -= pack.price;
        openings++;

        // Pull a blook
        const rand = Math.random() * totalDropRate;
        let cumulative = 0;
        let pulled = pack.blooks[pack.blooks.length - 1]; // fallback
        for (const blook of pack.blooks) {
            cumulative += blook.dropRate;
            if (rand <= cumulative) {
                pulled = blook;
                break;
            }
        }

        counts[pulled.name] = (counts[pulled.name] || 0) + 1;

        if (resell) {
            pool += pulled.sellPrice;
            totalResellEarned += pulled.sellPrice;
        }

        // Safety cap
        if (openings > 1_000_000) break;
    }

    const tokensRemaining = Math.round(pool);
    const netSpent        = tokens - tokensRemaining;
    const isPositive      = tokensRemaining >= tokens;

    const statsHtml = `
        <div class="modal-stats">
            ${statCard('Tokens', tokens.toLocaleString(), '', true)}
            ${statCard('Packs Opened', openings.toLocaleString())}
        </div>`;

    const blooksHtml = pack.blooks
        .map(b => {
            const count     = counts[b.name] || 0;
            const resellVal = resell ? ` | <span class="blook-sub-highlight">${(count * b.sellPrice).toLocaleString()}</span> earned` : '';
            const subtitle  = `Pulled <span class="blook-sub-highlight">${count}x</span> | <span class="blook-sub-highlight">${b.sellPrice}</span> tokens each${resellVal}`;
            return blookCard(b, subtitle, b.name, `${(b.dropRate / totalDropRate * 100).toFixed(2)}%`);
        })
        .join('');

    setTimeout(() => {
        openModal(
            `${packName} Pack — Simulate${resell ? ' (Resell On)' : ''}`,
            statsHtml + `<div class="blook-grid">${blooksHtml}</div>`,
            pack.bg
        );
    }, 500);
}

calculateBtn.addEventListener('click', calculate);
simulateBtn.addEventListener('click', simulate);