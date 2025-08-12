// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []

function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();

    if (nombre === '') {
        alert('Por favor, ingresa un nombre de tu amigo/a.');
        return;
    }

    amigos.push(nombre);
    input.value = ''; // Limpiar el campo de entrada
    mostrarAmigos();

} 

function mostrarAmigos() {
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Necesitas más amigos para sortear.');
        return;
        
    }
    let resultados = document.getElementById('resultado');
    resultados.innerHTML = '';

    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indice];

    let mensaje = document.createElement('li');
    mensaje.textContent = `Tu amigo secreto es: ${amigoSorteado}`;
    resultados.appendChild(mensaje);

    amigos = [];
    mostrarAmigos(); // Limpiar la lista de amigos después del sorteo
}
