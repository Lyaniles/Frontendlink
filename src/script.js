const display = document.getElementById('output');
const input = document.getElementById('userId');
const modulName = document.getElementById('modulName');
const jsonData = document.getElementById('jsonData');
const modulNameInput = document.getElementById('modulName'); // Added this line to get the modulName input

const defaultJson = {
    "modulNr": 0,
    "bezeichnung": "Your Module Name",
    "start": "2024-09-01",
    "ende": "2025-02-28",
    "kosten": 0,
    "aktiv": true
};

window.addEventListener('DOMContentLoaded', () => {
    jsonData.value = JSON.stringify(defaultJson, null, 2);
});

const moduleTable = document.getElementById('moduleTable').getElementsByTagName('tbody')[0];
const baseUrl = "https://it-university.ch/dandapi/resources/example/";
const extendedUrl = "https://it-university.ch/dandapi/resources/modul/";

function populateTable(data) {
    moduleTable.innerHTML = '';
    for (const key in data) {
        const row = moduleTable.insertRow();
        const keyCell = row.insertCell();
        const valueCell = row.insertCell();
        keyCell.textContent = key;
        valueCell.textContent = JSON.stringify(data[key], null, 2);
    }
}

// Simple Text Fetch
document.getElementById('text-toggle').addEventListener('click', () => {
    fetch('https://it-university.ch/dandapi/resources/example/text')
    .then(res => res.text())
    .then(data => display.innerText = data);
}); 

document.getElementById('json-toggle').addEventListener('click', () => {
    fetch('https://it-university.ch/dandapi/resources/example/json')
    .then(res => res.json())
    .then(data => {
        display.innerText = JSON.stringify(data, null, 2);
        populateTable(data);
    });
}); 

document.getElementById('295-toggle').addEventListener('click', () => {
    fetch('https://it-university.ch/dandapi/resources/example/295')
    .then(res => res.json())
    .then(data => {
        display.innerText = JSON.stringify(data, null, 2);
        populateTable(data);
    });
}); 

document.getElementById('btnGet').onclick = async () => {
    const id = input.value || '295';
    const response = await fetch(`https://it-university.ch/dandapi/resources/modul/${id}`);
    const data = await response.json();
    display.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`; // Pre Tag so browser respects formatting 
    populateTable(data);
    // data, null, 2 makes it pretty print with indentation of 2 spaces
};

document.getElementById('btnPost').onclick = async () => {
    let body;
    if (jsonData.value) {
        body = JSON.parse(jsonData.value);
    } else {
        body = JSON.stringify({
            modulNr: userId.value,    // Dynamisch vom User
            bezeichnung: modulName.value, // Dynamisch vom User
            start: "2024-09-01",
            ende: "2025-02-28",
            kosten: null,
            aktiv: true
        });
    }
    const response = await fetch(extendedUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    if (response.ok) {
        const data = await response.json();
        display.innerHTML = `<strong>Neu erstellt:</strong> <pre>${JSON.stringify(data, null, 2)}</pre>`;
        populateTable(data);
    } else {
        display.innerHTML = `<strong>Error:</strong> ${response.status} ${response.statusText}`;
    }
};

// PUT (Update) Request
// Updates an existing resource. The ID of the resource to be updated is passed in the URL.
// The new data for the resource is passed in the body of the request.
document.getElementById('btnPut').onclick = async () => {
    let body;
    if (jsonData.value) {
        body = jsonData.value;
    } else {
        body = JSON.stringify({
            modulNr: userId.value,    // Dynamisch vom User
            bezeichnung: modulName.value, // Dynamisch vom User
            aktiv: true
        });
    }
    const response = await fetch(extendedUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: body
    });
    if (response.ok) {
        const data = await response.json();
        display.innerHTML = `<strong>Aktualisiert:</strong> <pre>${JSON.stringify(data, null, 2)}</pre>`;
        populateTable(data);
    } else {
        display.innerHTML = `<strong>Error:</strong> ${response.status} ${response.statusText}`;
    }
};

// DELETE (Remove) Request
// Deletes an existing resource by passing the modulNr as a query parameter.
// carefull API creator uses 'nr' instead of 'modulNr'
document.getElementById('btnDelete').onclick = async () => {
    const id = input.value;
    if (!id) {
        alert('Please enter a ModulId to delete.');
        return;
    }
    const response = await fetch(extendedUrl + '?nr=' + id, {
        method: 'DELETE'
    });
    if (response.ok) {
        display.innerHTML = `<strong>Modul mit ID ${id} gelöscht.</strong>`;
    } else {
        const data = await response.json();
        display.innerHTML = `<strong>Error:</strong> <pre>${JSON.stringify(data, null, 2)}</pre>`;        
    }
};
// RESET Request
// Resets the data to its original state.
document.getElementById('btnReset').onclick = async () => {
    const response = await fetch(extendedUrl + 'reset', {
        method: 'GET'
    });
    if (response.ok) {
        display.innerHTML = `<strong>Daten wurden zurückgesetzt.</strong>`;
    } else {
        display.innerHTML = `<strong>Error:</strong> ${response.status} ${response.statusText}`;
    }
};

document.getElementById('btnLogin').onclick = async () => {
    const response = await fetch(extendedUrl + 'login', {
        method: 'GET'
    });
    if (response.ok) {
        const data = await response.text();
        display.innerHTML = `<strong>Login successful:</strong> ${data}`;
    } else {
        display.innerHTML = `<strong>Error:</strong> ${response.status} ${response.statusText}`;
    }
};