// ============================================================
// dialogflow.js — Dialogflow ES se baat karne ka code
// Kaam: User ka message Dialogflow ko bhejna aur jawab lana
// ============================================================

const dialogflow = require("@google-cloud/dialogflow");
require("dotenv").config();

// -----------------------------------------------------------
// Dialogflow Session Client banana
// Yeh Google Cloud se authenticate hota hai
//
// IMPORTANT: .env file mein yeh 2 cheezein daalni hain:
//   DIALOGFLOW_PROJECT_ID=tumhara-project-id
//   GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
// -----------------------------------------------------------
const sessionClient = new dialogflow.SessionsClient();

/**
 * detectIntent — User ka message Dialogflow ko bhejta hai
 *
 * @param {string} sessionId  - Har user ki unique ID (conversation yaad rakhne ke liye)
 * @param {string} message    - User ne jo likha
 * @returns {string}          - Bot ka jawab
 */
async function detectIntent(sessionId, message) {
  // Dialogflow project aur session ka path banana
  const projectId = process.env.DIALOGFLOW_PROJECT_ID;

  if (!projectId) {
    throw new Error(
      "DIALOGFLOW_PROJECT_ID .env file mein set nahin hai!"
    );
  }

  // Session path format: projects/{project}/agent/sessions/{session}
  const sessionPath = sessionClient.projectAgentSessionPath(
    projectId,
    sessionId
  );

  // -----------------------------------------------------------
  // Request object banana jo Dialogflow ko bhejna hai
  // -----------------------------------------------------------
  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: message,       // User ka message
        languageCode: "en",  // Language (English)
      },
    },
  };

  // -----------------------------------------------------------
  // Dialogflow API call karo
  // -----------------------------------------------------------
  const [response] = await sessionClient.detectIntent(request);

  // Response se bot ka jawab nikalte hain
  const result = response.queryResult;

  // Agar Dialogflow ne koi jawab diya
  if (result.fulfillmentText) {
    return result.fulfillmentText;
  }

  // Agar koi jawab nahin mila (fallback)
  return "Maafi chahta hoon, samajh nahin aaya. Kya aap dobara puch sakte hain?";
}

module.exports = { detectIntent };