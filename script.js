const dicas = [
    "Faça compostagem de restos orgânicos para reduzir resíduos.",
    "Use adubos verdes para manter a fertilidade do solo naturalmente.",
    "Evite o uso excessivo de agrotóxicos e prefira métodos biológicos.",
    "Plante árvores nas margens dos campos para preservar a biodiversidade.",
    "Invista em captação de água da chuva para irrigação sustentável."
];

document.getElementById('btnDica').addEventListener('click', () => {
    const indice = Math.floor(Math.random() * dicas.length);
    document.getElementById('dica').innerText = dicas[indice];
});