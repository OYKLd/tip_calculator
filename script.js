document.addEventListener('DOMContentLoaded', () => {
    // Éléments du DOM
    const billInput = document.getElementById('bill-amount');
    const tipButtons = document.querySelectorAll('.tip-btn');
    const tipSlider = document.getElementById('tip-slider');
    const tipPercentDisplay = document.getElementById('tip-percent');
    const peopleInput = document.getElementById('people');
    const tipAmountDisplay = document.getElementById('tip-amount');
    const totalAmountDisplay = document.getElementById('total-amount');
    const resetButton = document.getElementById('reset');
    
    let currentTipPercent = 15; // Pourcentage par défaut
    
    // Écouteurs d'événements
    billInput.addEventListener('input', calculateTip);
    peopleInput.addEventListener('input', calculateTip);
    tipSlider.addEventListener('input', updateTipFromSlider);
    resetButton.addEventListener('click', resetCalculator);
    
    // Ajouter des écouteurs pour les boutons de pourboire
    tipButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Supprimer la classe active de tous les boutons
            tipButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            button.classList.add('active');
            
            // Mettre à jour le pourcentage
            currentTipPercent = parseInt(button.dataset.percent);
            tipSlider.value = currentTipPercent;
            tipPercentDisplay.textContent = `${currentTipPercent}%`;
            
            calculateTip();
        });
    });
    
    // Mettre à jour le pourcentage depuis le slider
    function updateTipFromSlider() {
        currentTipPercent = parseInt(tipSlider.value);
        tipPercentDisplay.textContent = `${currentTipPercent}%`;
        
        // Désactiver le bouton actif si on utilise le slider
        tipButtons.forEach(btn => btn.classList.remove('active'));
        
        calculateTip();
    }
    
    // Calculer le pourboire et le total
    function calculateTip() {
        const billAmount = parseFloat(billInput.value) || 0;
        const numberOfPeople = parseInt(peopleInput.value) || 1;
        
        if (billAmount <= 0 || numberOfPeople <= 0) {
            resetButton.disabled = true;
            return;
        }
        
        // Activer le bouton de réinitialisation
        resetButton.disabled = false;
        
        // Calculer les montants
        const tipAmount = (billAmount * (currentTipPercent / 100)) / numberOfPeople;
        const totalPerPerson = (billAmount / numberOfPeople) + tipAmount;
        
        // Mettre à jour l'affichage en FCFA (sans décimales)
        tipAmountDisplay.textContent = `${Math.round(tipAmount).toLocaleString('fr-FR')} FCFA`;
        totalAmountDisplay.textContent = `${Math.round(totalPerPerson).toLocaleString('fr-FR')} FCFA`;
    }
    
    // Réinitialiser la calculatrice
    function resetCalculator() {
        billInput.value = '';
        peopleInput.value = '1';
        tipSlider.value = '15';
        tipPercentDisplay.textContent = '15%';
        tipAmountDisplay.textContent = '0 FCFA';
        totalAmountDisplay.textContent = '0 FCFA';
        currentTipPercent = 15;
        resetButton.disabled = true;
        
        // Réinitialiser les boutons
        tipButtons.forEach(btn => btn.classList.remove('active'));
    }
    
    // Validation des entrées
    function validateInput(input) {
        // Empêcher les valeurs négatives
        if (input.value < 0) {
            input.value = 0;
        }
        
        // Pour le champ de facture, limiter à 2 décimales
        if (input === billInput && input.value.includes('.')) {
            const parts = input.value.split('.');
            if (parts[1].length > 2) {
                input.value = parseFloat(input.value).toFixed(2);
            }
        }
        
        // Pour le nombre de personnes, s'assurer que c'est un entier
        if (input === peopleInput) {
            input.value = Math.round(input.value);
        }
    }
    
    // Ajouter la validation en temps réel
    billInput.addEventListener('blur', () => validateInput(billInput));
    peopleInput.addEventListener('blur', () => validateInput(peopleInput));
});
