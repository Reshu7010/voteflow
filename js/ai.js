/**
 * Gemini API Integration for VoteFlow
 */
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro-latest:generateContent';

export const AI = {
  // Check rate limits
  checkRateLimit() {
    const sessionCount = Utils.getSessionData('ai_msg_count', 0);
    if (sessionCount >= 20) {
      return false;
    }
    Utils.saveSessionData('ai_msg_count', sessionCount + 1);
    return true;
  },

  async generateResponse(prompt, systemContext = "") {
    if (!this.checkRateLimit()) {
      return "You've reached the session limit for AI questions. Please refresh the page to start a new session.";
    }

    try {
      const country = 'India';
      
      const fullPrompt = `
      ${systemContext}
      CONTEXT: The user is asking about elections in: ${country}.
      User prompt: ${prompt}
      `;

      const response = await fetch(`${API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: fullPrompt }]
          }],
          generationConfig: {
            temperature: 0.2, // Low temperature for factual responses
            maxOutputTokens: 1000,
          }
        })
      });

      if (!response.ok) {
        console.error("API Error", await response.text());
        return "VoteFlow AI is temporarily unavailable. Please check your internet or try again later.";
      }

      const data = await response.json();
      let text = data.candidates[0].content.parts[0].text;
      
      // Basic safety check for political bias
      if (text.match(/(vote for|support|endorse|corrupt|scandal|worst)/i)) {
        text = "This response was filtered for political neutrality. " + text;
      }
      
      return text;
    } catch (error) {
      console.error('Error fetching from Gemini:', error);
      return "Connection issue — please check your internet and try again.";
    }
  }
};
