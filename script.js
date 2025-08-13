document.getElementById('travelForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Obtener los valores del formulario
    const country = document.getElementById('country').value;
    const transport = document.getElementById('transport').value;
    const date = document.getElementById('date').value;
    const tipoviaje = document.getElementById('tipoviaje').value;
    const tiempo = document.getElementById('tiempo').value;
    const fechastentativas = document.getElementById('fechastentativas').value;

    // Mensaje predeterminado (puede personalizarlo)
    const defaultMessage = "¡Sorpresa! Este es tu paquete de viaje para un destino increíble conmigo. ¡Espero que lo disfrutes mucho!";

    // Validar si los campos están completos
    if (country && transport && date && tipoviaje && tiempo && fechastentativas) {
        // Mostrar la animación del regalo
        document.getElementById('giftAnimation').style.display = 'block';
        document.getElementById('countdown').style.display = 'block';

        // Inicializar cuenta regresiva
        let seconds = 5;
        const countdownElement = document.getElementById('secondsLeft');
        const countdownInterval = setInterval(function() {
            countdownElement.textContent = seconds;
            seconds--;
            if (seconds < 0) {
                clearInterval(countdownInterval);
                showGiftCard(country, transport, date,tipoviaje,tiempo,fechastentativas, defaultMessage);
            }
        }, 1000);
    } else {
        alert('Por favor, complete todos los campos.');
    }
});

function showGiftCard(country, transport, date,tipoviaje,tiempo,fechastentativas, message) {
    // Mostrar la tarjeta de regalo con el paquete armado
    document.getElementById('selectedCountry').textContent = country;
    document.getElementById('selectedTransport').textContent = transport;
    document.getElementById('selectedDate').textContent = new Date(date).toLocaleDateString('es-ES');
    document.getElementById('selectedMessage').textContent = message;
    document.getElementById('selectedtipoviaje').textContent = tipoviaje ;
    document.getElementById('selectedtiempo').textContent = tiempo;
    document.getElementById('selectedfechastentativas').textContent = fechastentativas;

    // Ocultar el formulario y mostrar la tarjeta de regalo
    document.getElementById('travelForm').style.display = 'none';
    document.getElementById('giftCard').style.display = 'block';
    document.getElementById('giftAnimation').style.display = 'none';
    document.getElementById('countdown').style.display = 'none';
}

function showBirthdayAnimation() {
    const animationDiv = document.getElementById('birthdayAnimation');
    const confettiDiv = animationDiv.querySelector('.confetti');
    confettiDiv.innerHTML = '';
    // Generar serpentinas de colores
    const colors = ['#f67280', '#c26be0', '#ffe066', '#6bcbe0', '#ffb347', '#a94cc2'];
    for (let i = 0; i < 24; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 95}%`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = `${Math.random() * 0.8}s`;
        confettiDiv.appendChild(piece);
    }
    animationDiv.style.display = 'block';
    // Ocultar animación después de 4 segundos
    setTimeout(() => {
        animationDiv.style.display = 'none';
    }, 4000);
}

// Llama a showBirthdayAnimation cuando se genera la tarjeta
document.getElementById('travelForm').addEventListener('submit', function(e) {
    setTimeout(showBirthdayAnimation, 300); // Ligeramente después de mostrar la tarjeta
});
