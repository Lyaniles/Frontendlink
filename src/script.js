const display = document.getElementById('output');
const input = document.getElementById('userId');
const baseUrl = "https://it-university.ch/dandapi/resources/example/";

// Simple Text

document.getElementById('text-toggle').addEventListener('click', () => {
    fetch('https://it-university.ch/dandapi/resources/example/text')
    .then(res => res.text())
    .then(data => display.innerText = data);
}); 

document.getElementById('json-toggle').addEventListener('click', () => {
    fetch('https://it-university.ch/dandapi/resources/example/json')
    .then(res => res.json())
    .then(data => display.innerText = JSON.stringify(data, null, 2));
}); 

document.getElementById('295-toggle').addEventListener('click', () => {
    fetch('https://it-university.ch/dandapi/resources/example/295')
    .then(res => res.json())
    .then(data => display.innerText = JSON.stringify(data, null, 2));
}); 

document.getElementById('btnGet').onclick = async () => {
    const id = input.value || '295';
    const response = await fetch(`https://it-university.ch/dandapi/resources/example/${id}`);
    const data = await response.json();
    display.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`; // Pre Tag so browser respects formatting 
    // data, null, 2 makes it pretty print with indentation of 2 spaces
};

document.getElementById('btnPost').onclick = async () => {
    const response = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            modulNr: userId.value,    // Dynamisch vom User
            bezeichnung: modulName.value, // Dynamisch vom User
            aktiv: true
        })
    });
    const data = await response.json();
    display.innerHTML = `<strong>Neu erstellt:</strong> <pre>${JSON.stringify(data, null, 2)}</pre>`;
};