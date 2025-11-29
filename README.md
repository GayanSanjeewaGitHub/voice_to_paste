# 🎤 Voice to Text - Docker & Vercel Ready

A simple, real-time voice-to-text transcription tool that runs entirely in your browser. No server required!

## ✨ Features

- **Real-time transcription**: See your words appear as you speak
- **Simple controls**: Start and stop listening with one click
- **Editable output**: Edit the transcribed text directly in the interface
- **Copy to clipboard**: One-click copy for easy pasting anywhere
- **Clear text**: Reset and start fresh
- **Responsive design**: Works on desktop and mobile devices
- **Privacy-focused**: All processing happens in your browser
- **Docker ready**: Easy containerized deployment
- **Vercel ready**: One-click cloud deployment

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser.

### Option 2: Docker
```bash
# Build the image
docker build -t voice-to-text .

# Run the container
docker run -d -p 8080:80 --name voice-to-text-container voice-to-text

# Access at http://localhost:8080
```

### Option 3: Docker Compose
```bash
# Start the application
docker-compose up -d

# Access at http://localhost:8080

# Stop the application
docker-compose down
```

## 🌐 Deploy to Vercel

### One-Click Deploy
1. Push this repository to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 📝 How to Use

1. **Allow microphone access**: Your browser will ask for permission to use your microphone
2. **Start listening**: Click the "Start Listening" button
3. **Speak clearly**: Talk into your microphone - your words will appear in real-time
4. **Stop listening**: Click "Stop Listening" when you're done
5. **Copy or edit**: Use the "Copy Text" button to copy your transcription, or click in the text area to edit it manually
6. **Clear**: Use "Clear Text" to reset and start over

## 🌐 Browser Compatibility

This tool uses the Web Speech API, which is supported by:

- ✅ Google Chrome (recommended)
- ✅ Microsoft Edge
- ✅ Safari (macOS and iOS)
- ⚠️ Firefox (limited support)


## 🐳 Docker Commands

```bash
# Build image
docker build -t voice-to-text .

# Run container
docker run -d -p 8080:80 --name voice-to-text-container voice-to-text

# View logs
docker logs voice-to-text-container

# Stop container
docker stop voice-to-text-container

# Remove container
docker rm voice-to-text-container

# Remove image
docker rmi voice-to-text
```

## 📁 Project Structure

```
voice_to_paste/
├── index.html          # Main HTML file
├── style.css           # Styling
├── script.js           # Speech recognition logic
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose configuration
├── nginx.conf          # Nginx server configuration
├── vercel.json         # Vercel deployment configuration
├── .dockerignore       # Docker ignore file
└── README.md           # This file
```

## 🛠️ Technology

Built with:
- HTML5
- CSS3
- JavaScript
- Web Speech API (SpeechRecognition)
- Nginx (for Docker)
- Vercel (for cloud deployment)

## 📝 Usage Tips

- Speak clearly and at a normal pace
- Minimize background noise for better accuracy
- The tool supports continuous listening - keep speaking and it will continue transcribing
- You can manually edit the text after transcription
- The default language is English (US), but this can be modified in `script.js`
- Works best in Chrome, Edge, or Safari

## 🔧 Customization

To change the language, edit the `script.js` file:

```javascript
recognition.lang = 'en-US'; // Change to your preferred language code
```

Supported language codes include:
- `en-US` - English (United States)
- `en-GB` - English (United Kingdom)
- `es-ES` - Spanish (Spain)
- `fr-FR` - French (France)
- `de-DE` - German (Germany)
- And many more...

### Change Port (Docker)

Edit `docker-compose.yml`:

```yaml
ports:
  - "YOUR_PORT:80"  # Change YOUR_PORT to desired port
```

## 🔒 Security

- HTTPS recommended for microphone access in production
- Security headers configured in nginx
- No data sent to external servers
- All processing happens client-side

## ⚠️ Requirements

- **Browser**: Modern browser with Web Speech API support
- **Microphone**: Working microphone for voice input
- **HTTPS**: Required in production (Vercel provides this automatically)
- **Docker** (optional): For containerized deployment

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Feel free to fork, modify, and submit pull requests!

## ⚠️ Note

This tool requires microphone access to function. All speech processing happens locally in your browser - no data is sent to external servers.