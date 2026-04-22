// ============================================================
// dialogflow.js — Dialogflow ES Integration
// Handles sending user messages to Dialogflow and returning
// the agent's response back to the caller.
// ============================================================

const dialogflow = require("@google-cloud/dialogflow");
require("dotenv").config();

// -----------------------------------------------------------
// Initialize the Dialogflow Sessions Client
// Authentication is handled via Google Cloud credentials.
//
// Required environment variables in .env:
//   DIALOGFLOW_PROJECT_ID=your-project-id
//   GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
// -----------------------------------------------------------
const sessionClient = new dialogflow.SessionsClient();

/**
 * detectIntent — Sends a user message to Dialogflow and returns the agent's reply.
 *
 * Each session ID should be unique per user so Dialogflow can
 * maintain conversation context across multiple turns.
 *
 * @param {string} sessionId  - Unique identifier for the user's session
 * @param {string} message    - The message text submitted by the user
 * @returns {Promise<string>} - The fulfillment text returned by the Dialogflow agent
 */
async function detectIntent(sessionId, message) {
  const projectId = process.env.DIALOGFLOW_PROJECT_ID;

  if (!projectId) {
    throw new Error(
      "DIALOGFLOW_PROJECT_ID is not defined in the environment variables."
    );
  }

  // Construct the session path in the format Dialogflow expects:
  // projects/{project}/agent/sessions/{session}
  const sessionPath = sessionClient.projectAgentSessionPath(
    projectId,
    sessionId
  );

  // -----------------------------------------------------------
  // Build the request payload for the Dialogflow API
  // -----------------------------------------------------------
  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: message,       // Raw input from the user
        languageCode: "en",  // Language code for intent matching
      },
    },
  };

  // -----------------------------------------------------------
  // Send the request to Dialogflow and await the response
  // -----------------------------------------------------------
  const [response] = await sessionClient.detectIntent(request);

  const result = response.queryResult;

  // Return the fulfillment text if the agent matched an intent
  if (result.fulfillmentText) {
    return result.fulfillmentText;
  }

  // Fallback response when no intent could be matched
  return "I'm sorry, I didn't quite understand that. Could you please rephrase?";
}

module.exports = { detectIntent };