Here's a clean, professional **README.md** for VoteFlow:

---

```markdown
# VoteFlow 🗳️

> Your journey through democracy, step by step.

![VoteFlow Banner](assets/og-image.png)

## Overview

VoteFlow is a full-fledged, AI-powered civic education 
web application that helps citizens understand the 
election process, voting steps, timelines, and democratic 
procedures in a clear, simple, and interactive way.

Built for the civic-minded. Designed for everyone.

---

## ✨ Features

- 🏠 **Home**            — Hero landing with stats, 
                           features, and journey preview
- 📚 **How Elections Work** — In-depth education with 
                           tabs, flip cards, and timelines
- 🗺️ **My Voting Journey**  — Personalized step-by-step 
                           voter guide with progress tracking
- 🤖 **AI Guide**         — Full Gemini-powered civic 
                           Q&A assistant
- 📅 **Election Timeline** — Interactive SVG timeline 
                           visualizer with countdown
- 📖 **Glossary**         — 200+ civic terms with 
                           live search and filters
- 🧠 **Quiz**             — AI-generated civic 
                           knowledge quiz with scoring

---

## 🚀 Getting Started

### Prerequisites
- A modern browser (Chrome, Firefox, Safari, Edge)
- A valid Gemini API key
- Node.js (optional, for local server)

### Installation

1. Clone the repository
   git clone https://github.com/yourusername/voteflow.git

2. Navigate into the project
   cd voteflow

3. Set up your API key
   cp js/config.example.js js/config.js
   Then open config.js and add your Gemini API key:
   const CONFIG = {
     GEMINI_API_KEY: "your-api-key-here"
   };

4. Run the app
   Option A — Open directly:
   open index.html

   Option B — Serve locally (recommended):
   npx serve .
   Then visit http://localhost:3000

---

## 🗂️ Project Structure

voteflow/
├── index.html
├── how-elections-work.html
├── journey.html
├── ai-guide.html
├── timeline.html
├── glossary.html
├── quiz.html
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── components.css
│   ├── navigation.css
│   └── animations.css
├── js/
│   ├── config.js          ← gitignored (add your key here)
│   ├── config.example.js
│   ├── navigation.js
│   ├── ai.js
│   ├── journey.js
│   ├── timeline.js
│   ├── glossary.js
│   ├── quiz.js
│   └── utils.js
├── assets/
│   ├── logo.svg
│   ├── favicon.ico
│   └── og-image.png
├── .gitignore
└── README.md

---

## 🛠️ Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | Vanilla HTML5, CSS3, JavaScript   |
| AI Engine   | Gemini 3.1 Pro (Google AI SDK)    |
| Icons       | Lucide Icons (CDN)                |
| Fonts       | Google Fonts (Cormorant, Syne,    |
|             | Inter, IBM Plex Mono)             |
| Storage     | localStorage + sessionStorage     |
| Frameworks  | None — zero dependencies          |

---

## 🔒 Security

- API key loaded from local config file (never hardcoded)
- All user input is sanitized before API calls
- No personal data collected or transmitted
- Session-only storage for conversation history
- Rate limiting: 20 AI messages per session
- All external links use rel="noopener noreferrer"

---

## ♿ Accessibility

VoteFlow meets WCAG 2.1 AA standards:

- Keyboard navigable throughout
- Screen reader compatible (semantic HTML5)
- 4.5:1 minimum color contrast ratio
- Reduced motion support via media query
- Skip-to-content link on every page
- All icons include aria-label attributes

---

## 🌍 Supported Countries

VoteFlow provides localized election information for:

United States • India • United Kingdom • Australia
Canada • Germany • France • Brazil • South Africa
+ General/Universal mode for all other countries

---

## ⚖️ Non-Partisan Commitment

VoteFlow does not endorse, support, or oppose any 
political party, candidate, ideology, or electoral 
outcome. All content is strictly for civic education 
purposes only.

The AI assistant is programmed to refuse political 
opinion questions and redirect users to process-based 
information only.

---

## 📸 Screenshots

| Page              | Preview                        |
|-------------------|--------------------------------|
| Home              | ![Home](assets/screens/home.png) |
| AI Guide          | ![AI](assets/screens/ai.png)   |
| Journey Tracker   | ![Journey](assets/screens/journey.png) |
| Timeline          | ![Timeline](assets/screens/timeline.png) |
| Quiz              | ![Quiz](assets/screens/quiz.png) |

---

## 🤝 Contributing

Pull requests are welcome!

1. Fork the repository
2. Create your feature branch
   git checkout -b feature/your-feature-name
3. Commit your changes
   git commit -m "Add: your feature description"
4. Push to the branch
   git push origin feature/your-feature-name
5. Open a Pull Request

---

## 📄 License

MIT License — free to use, modify, and distribute 
with attribution.

---

## 👨‍💻 Author

Built with ❤️ for the civic tech hackathon.
Powered by Gemini 3.1 Pro + a belief that every 
voter deserves clarity.

---

⭐ If VoteFlow helped you, give it a star on GitHub!
```

---

This README covers everything judges and developers look for — setup instructions, structure, tech stack, security, accessibility, and your non-partisan commitment. Drop it in your root folder and you're good to go. 🚀
