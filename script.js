document.addEventListener('DOMContentLoaded', () => {
    const animal = document.getElementById('animalModel');
    const animal1 = document.getElementById('animalModel1');
    const marker = document.getElementById('marker');
    const marker1 = document.getElementById('marker1');
    const counterDisplay = document.getElementById('counter');
    const downloadBtn = document.getElementById('downloadMarker')
    const downloadBtn1 = document.getElementById('downloadMarker1')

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
        link.href = 'assets/makers/ardilla.png';
        link.download = 'marcador-ardilla.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    })

    downloadBtn1.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'assets/makers/alce.png';
        link.download = 'marcador-alce.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    })
});
