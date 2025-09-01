// storage.js

// Troque o prefixo conforme o site
const PREFIX = "painel-ldl2"; // No outro projeto coloque "site2_"

function setItem(key, value) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
}

function getItem(key) {
    const item = localStorage.getItem(PREFIX + key);
    return item ? JSON.parse(item) : null;
}

function removeItem(key) {
    localStorage.removeItem(PREFIX + key);
}