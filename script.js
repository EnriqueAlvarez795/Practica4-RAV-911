document.addEventListener('DOMContentLoaded', () => {
    const animal = document.getElementById('animalModel');
    const marker = document.getElementById('marker');
    const counterDisplay = document.getElementById('counter');
    const downloadBtn = document.getElementById('downloadMarker')

    let counter = 0;
    
    // Evento cuando se encuentra el marcador
    marker.addEventListener('markerFound', () => {
        counter++;
        counterDisplay.textContent = counter;
        document.getElementById('instructions').classList.add('hidden');
        console.log("Marcador detectado!");
    });

    // Evento cuando se pierde el marcador
    marker.addEventListener('markerLost', () => {
        console.log('Marcador perdido');
        document.getElementById('instructions').classList.remove('hidden');
    });

    downloadBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'assets/makers/pandas.png';
        link.download = 'mi-marcador.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    })
});
