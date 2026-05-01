# VisualFram Studio

VisualFram Creative Studio & Automation Platform

## Features

### VisualFram Studio
AI-native creative direction, campaign visuals, product shots, editorial scenes, video concepts, social assets, and campaign decks.

### VisualFram Automation
Ecommerce AI automation for WhatsApp, Instagram DMs, and website chat. Support automation, order confirmations, tracking, reviews, and more.

## Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

**Important:** Never commit `.env` to version control. The `.env` file is in `.gitignore`.

```
DEEPSEEK_API_KEY=your_api_key_here
DEEPSEEK_MODEL=deepseek-chat
```

### Running the Server

```bash
npm start
```

Or for development:

```bash
npm run dev
```

Server runs on `http://localhost:3000` by default.

## API Endpoints

### POST /api/creative-assistant

Send a message to the creative assistant with optional history and context.

**Request:**
```json
{
  "message": "Help me with a campaign visual",
  "history": [
    { "role": "user", "text": "What can you do?" },
    { "role": "assistant", "text": "I help with creative direction..." }
  ],
  "context": "VisualFram creative studio assistant"
}
```

**Response:**
```json
{
  "reply": "I can help you develop a compelling visual direction for your campaign..."
}
```

## Security

- API keys are stored in `.env` file (not in git)
- All sensitive data is handled server-side
- Request validation and sanitization
- Rate limiting recommended for production

## Deployment

Ensure environment variables are set on your hosting platform before deploying.

## License

MIT
