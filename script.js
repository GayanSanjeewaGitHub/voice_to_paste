// Initialize speech recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    document.getElementById('status').textContent = 'Speech Recognition not supported. Please use Chrome, Edge, or Safari.';
    document.getElementById('status').className = 'status error';
    document.getElementById('startBtn').disabled = true;
}

const recognition = SpeechRecognition ? new SpeechRecognition() : null;

if (recognition) {
    recognition.continuous = true; // Keep listening
    recognition.interimResults = true; // Show results as they come
    recognition.lang = 'en-US'; // Set language
}

// Get DOM elements
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const textOutput = document.getElementById('textOutput');
const status = document.getElementById('status');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');

let isListening = false;
let finalTranscript = '';

// Start listening
startBtn.addEventListener('click', () => {
    if (!recognition) {
        status.textContent = 'Speech Recognition not available';
        status.className = 'status error';
        return;
    }
    
    if (!isListening) {
        try {
            recognition.start();
            isListening = true;
            startBtn.disabled = true;
            stopBtn.disabled = false;
            status.textContent = '🎤 Listening...';
            status.className = 'status listening';
            
            // Clear placeholder text on first start
            if (textOutput.textContent === 'Your transcribed text will appear here...') {
                textOutput.textContent = '';
                finalTranscript = '';
            }
        } catch (error) {
            console.error('Failed to start recognition:', error);
            status.textContent = 'Failed to start. Check microphone permissions.';
            status.className = 'status error';
            isListening = false;
        }
    }
});

// Stop listening
stopBtn.addEventListener('click', () => {
    if (isListening) {
        recognition.stop();
        isListening = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
        status.textContent = 'Stopped';
        status.className = 'status stopped';
    }
});

// Handle recognition results
if (recognition) {
    recognition.onresult = (event) => {
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            
            if (event.results[i].isFinal) {
                finalTranscript += transcript + ' ';
            } else {
                interimTranscript += transcript;
            }
        }

        // Update the text output
        textOutput.textContent = finalTranscript + interimTranscript;
        
        // Auto-scroll to bottom
        textOutput.scrollTop = textOutput.scrollHeight;
    };

    // Handle recognition errors
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        
        let errorMessage = '';
        
        switch(event.error) {
            case 'no-speech':
                errorMessage = 'No speech detected. Please try again.';
                break;
            case 'audio-capture':
                errorMessage = 'No microphone found. Please connect a microphone.';
                break;
            case 'not-allowed':
                errorMessage = '⚠️ Microphone access denied. Please allow microphone access in your browser settings.';
                break;
            case 'aborted':
                errorMessage = 'Speech recognition aborted. Click Start to try again.';
                break;
            case 'network':
                errorMessage = 'Network error. Check your internet connection.';
                break;
            case 'service-not-allowed':
                errorMessage = '⚠️ Speech service not allowed. Use HTTPS or localhost.';
                break;
            default:
                errorMessage = `Error: ${event.error}. Please try again.`;
        }
        
        status.textContent = errorMessage;
        status.className = 'status error';
        
        isListening = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };

    // Handle recognition end
    recognition.onend = () => {
        if (isListening) {
            // Restart if it ended unexpectedly
            recognition.start();
        }
    };
}

// Copy text to clipboard
copyBtn.addEventListener('click', async () => {
    const text = textOutput.textContent;
    
    if (text && text !== 'Your transcribed text will appear here...') {
        try {
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                copyBtn.textContent = '📋 Copy Text';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy text:', err);
            alert('Failed to copy text. Please select and copy manually.');
        }
    }
});

// Clear text
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all text?')) {
        textOutput.textContent = 'Your transcribed text will appear here...';
        finalTranscript = '';
        status.textContent = 'Text cleared';
        status.className = 'status';
    }
});

// Prevent default text editing behavior on certain keys
textOutput.addEventListener('keydown', (e) => {
    // Allow normal editing
    if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Enter') {
        // Update finalTranscript when user manually edits
        setTimeout(() => {
            finalTranscript = textOutput.textContent;
        }, 10);
    }
});
