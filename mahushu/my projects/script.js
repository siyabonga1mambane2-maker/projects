function updateTemperature() {
    const tempInput = document.getElementById('temperatureInput');
    currentTemperature = parseFloat(tempInput.value);
    
    if (isNaN(currentTemperature)) {
        alert('Please enter a valid temperature');
        return;
    }
    
    updateTemperatureMessage();
    
    // If auto mode is enabled, check if we need to turn on/off the aircon
    if (autoMode) {
        checkAutoMode();
    }
}

function toggleAircon() {
    if (autoMode) {
        alert('Auto mode is enabled. Disable auto mode to manually control the aircon.');
        return;
    }
    
    isAirconOn = !isAirconOn;
    updateButtonState();
    updateTemperatureMessage();
}

function toggleAutoMode() {
    const autoModeCheckbox = document.getElementById('autoMode');
    autoMode = autoModeCheckbox.checked;
    
    if (autoMode) {
        // Auto mode enabled - let the system control the aircon
        checkAutoMode();
    } else {
        // Auto mode disabled - keep current state but update display
        updateButtonState();
        updateTemperatureMessage();
    }
}

function checkAutoMode() {
    const previousState = isAirconOn;
    
    if (currentTemperature < 10) {
        // Temperature is below 10°C - turn on aircon
        isAirconOn = true;
    } else {
        // Temperature is 10°C or above - turn off aircon
        isAirconOn = false;
    }
    
    // Only update if state changed
    if (previousState !== isAirconOn) {
        updateButtonState();
        updateTemperatureMessage();
    }
}

function updateButtonState() {
    const airconButton = document.getElementById('airconButton');
    const statusText = document.getElementById('statusText');
    
    if (autoMode) {
        if (isAirconOn) {
            airconButton.className = 'aircon-btn auto-on';
            statusText.textContent = 'AUTO ON';
            statusText.style.color = '#2196F3';
        } else {
            airconButton.className = 'aircon-btn off';
            statusText.textContent = 'AUTO OFF';
            statusText.style.color = '#f44336';
        }
    } else {
        if (isAirconOn) {
            airconButton.className = 'aircon-btn on';
            statusText.textContent = 'MANUAL ON';
            statusText.style.color = '#4CAF50';
        } else {
            airconButton.className = 'aircon-btn off';
            statusText.textContent = 'MANUAL OFF';
            statusText.style.color = '#f44336';
        }
    }
}

function updateTemperatureMessage() {
    const messageElement = document.getElementById('temperatureMessage');
    
    if (currentTemperature < 10) {
        messageElement.textContent = `Temperature is ${currentTemperature}°C - It's cold! Aircon ${isAirconOn ? 'is running' : 'should be on'}.`;
        messageElement.className = 'message cold';
    } else {
        messageElement.textContent = `Temperature is ${currentTemperature}°C - Normal conditions. Aircon ${isAirconOn ? 'is running' : 'is off'}.`;
        messageElement.className = 'message normal';
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    updateTemperatureMessage();
    updateButtonState();
});