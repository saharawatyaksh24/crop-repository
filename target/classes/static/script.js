const API_BASE_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Form Submission ---
    const form = document.getElementById('advisory-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('.primary-btn');
            const originalBtnText = submitBtn.textContent;
            
            const formData = {
                soilType: document.getElementById('soil-type').value,
                location: document.getElementById('location-input').value,
                season: document.getElementById('season-type').value
            };

            submitBtn.textContent = 'Fetching...';
            submitBtn.disabled = true;

            try {
                const response = await fetch(`${API_BASE_URL}/recommend`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const data = await response.json();
                
                const resultContainer = document.getElementById('dashboard-response');
                resultContainer.classList.remove('hidden');
                
                if (data.recommendedCrop) {
                    document.getElementById('rec-crop').textContent = data.recommendedCrop;
                    document.getElementById('rec-water').textContent = 'Moderate (Assumed)';
                    document.getElementById('rec-source').textContent = 'SmartAgro DB';
                    document.getElementById('rec-advice').textContent = data.description || 'Suitable for the given conditions.';
                    resultContainer.style.borderLeftColor = '#27ae60';
                } else if (data.message) {
                    document.getElementById('rec-crop').textContent = 'Notice';
                    document.getElementById('rec-water').textContent = '--';
                    document.getElementById('rec-source').textContent = 'System';
                    document.getElementById('rec-advice').textContent = data.message;
                    resultContainer.style.borderLeftColor = '#f39c12';
                }

            } catch (error) {
                console.error('Error fetching recommendation:', error);
                const resultContainer = document.getElementById('dashboard-response');
                resultContainer.classList.remove('hidden');
                document.getElementById('rec-crop').textContent = 'Error';
                document.getElementById('rec-water').textContent = '--';
                document.getElementById('rec-source').textContent = '--';
                document.getElementById('rec-advice').textContent = 'Failed to connect to the backend server on port 8081.';
                resultContainer.style.borderLeftColor = '#e74c3c';
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // Initialize prices on load
    loadPrices();

    // Allow Enter key in chat input
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});

// --- 2. Live Weather ---
async function getWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput ? cityInput.value.trim() : '';
    
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    const tempEl = document.getElementById('temp');
    const condEl = document.getElementById('condition');
    const humEl = document.getElementById('humidity');

    tempEl.textContent = '...';
    
    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            tempEl.textContent = '--';
            condEl.textContent = 'City not found';
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code`);
        const weatherData = await weatherRes.json();

        const current = weatherData.current;
        tempEl.textContent = `${current.temperature_2m} °C`;
        humEl.textContent = `${current.relative_humidity_2m}%`;
        
        const code = current.weather_code;
        let condition = "Clear";
        if (code >= 1 && code <= 3) condition = "Cloudy";
        if (code >= 51 && code <= 67) condition = "Rainy";
        if (code >= 71 && code <= 77) condition = "Snow";
        if (code >= 95) condition = "Thunderstorm";
        
        condEl.textContent = condition;

    } catch (error) {
        console.error('Weather API error:', error);
        tempEl.textContent = 'Error';
        condEl.textContent = '--';
        humEl.textContent = '--';
    }
}

// --- 3. Market Prices ---
function loadPrices() {
    const btn = document.querySelector('.refresh-btn');
    if (btn) {
        btn.textContent = 'Refreshing...';
        btn.disabled = true;
    }

    setTimeout(() => {
        const baseRice = 2100;
        const baseWheat = 2275;
        const baseMaize = 1960;

        document.getElementById('ricePrice').textContent = `₹ ${baseRice + Math.floor(Math.random() * 100)}`;
        document.getElementById('wheatPrice').textContent = `₹ ${baseWheat + Math.floor(Math.random() * 80)}`;
        document.getElementById('maizePrice').textContent = `₹ ${baseMaize + Math.floor(Math.random() * 50)}`;

        if (btn) {
            btn.textContent = 'Refresh Prices';
            btn.disabled = false;
        }
    }, 800);
}

// --- 4. Smart Agro Assistant ---
function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput ? chatInput.value.trim() : '';
    if (!message) return;

    appendMessage(message, 'user-message');
    chatInput.value = '';

    setTimeout(() => {
        const botResponse = generateMockResponse(message);
        appendMessage(botResponse, 'assistant-message');
    }, 1000);
}

function appendMessage(text, className) {
    const chatBox = document.getElementById('chat-box');
    if (!chatBox) return;
    
    const msgDiv = document.createElement('div');
    msgDiv.className = className;
    msgDiv.textContent = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function generateMockResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    if (msg.includes('wheat')) return "Wheat is a Rabi crop usually sown between October and December.";
    if (msg.includes('cotton')) return "Cotton requires black soil and warm climate. It's heavily grown in Gujarat and Maharashtra.";
    if (msg.includes('price')) return "You can check the latest mandi prices in the widget above!";
    if (msg.includes('weather')) return "Type your city name in the Live Weather widget to get current conditions.";
    
    return "I am currently in basic mode. The Gemini AI integration will be activated soon to answer this!";
}
