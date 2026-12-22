
const button = document.getElementById('click-button');

button.addEventListener('click', ()  => { 
    alert('Boba places i like!');
    button.textContent = '1. Gong Cha 2. Kung fu Tea 3. Heytea 4. Mollytea 5. Teado 6. Tiger Sugar 7. Chicha San Chen 8. Vivi Boba Tea.'; 
    console.log('Button clicked!');
});