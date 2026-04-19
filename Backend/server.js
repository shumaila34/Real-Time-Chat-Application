// ============================================================
// server.js — Main Backend Server
// Purpose: Run WebSocket server and communicate with Dialogflow
// ============================================================

const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const { detectIntent } = require("./dialogflow");
const { v4: uuidv4 } = require("uuid");
require("dotenv").config();

// -----------------------------------------------------------
// Initialize Express app and HTTP server
// (WebSocket runs on top of the HTTP server)
// -----------------------------------------------------------
const app = express();
const server = http.createServer(app);

// -----------------------------------------------------------
// Initialize WebSocket Server
// Upgrades the HTTP server to support WebSocket connections
// -----------------------------------------------------------
const wss = new WebSocket.Server({ server });

console.log("✅ WebSocket server is initializing...");

// -----------------------------------------------------------
// Handle new client connections
// -----------------------------------------------------------
wss.on("connection", (ws) => {
  // Generate a unique session ID for each user
  // This allows Dialogflow to maintain conversation context
  const sessionId = uuidv4();

  console.log(`🟢 New user connected! Session ID: ${sessionId}`);

  // Send a welcome message to the newly connected client
  ws.send(
    JSON.stringify({
      sender: "bot",
      message: "Hello! Welcome to the Flight Booking Assistant. How can I help you today?",
    })
  );

  // -----------------------------------------------------------
  // Handle incoming messages from the client
  // -----------------------------------------------------------
  ws.on("message", async (data) => {
    let userMessage;

    try {
      // Parse the incoming JSON message from the client
      const parsed = JSON.parse(data);
      userMessage = parsed.message;
      console.log(`📩 User said: "${userMessage}"`);
    } catch (err) {
      console.error("❌ Failed to parse message:", err.message);
      ws.send(
        JSON.stringify({
          sender: "bot",
          message: "Sorry, something went wrong. Please try again.",
        })
      );
      return;
    }

    // -----------------------------------------------------------
    // Forward message to Dialogflow and retrieve response
    // -----------------------------------------------------------
    try {
      const botReply = await detectIntent(sessionId, userMessage);
      console.log(`🤖 Bot response: "${botReply}"`);

      // Send Dialogflow's response back to the client via WebSocket
      ws.send(
        JSON.stringify({
          sender: "bot",
          message: botReply,
        })
      );
    } catch (err) {
      console.error("❌ Dialogflow error:", err.message);
      ws.send(
        JSON.stringify({
          sender: "bot",
          message: "Unable to reach Dialogflow. Please check your connection and try again.",
        })
      );
    }
  });

  // -----------------------------------------------------------
  // Handle client disconnection
  // -----------------------------------------------------------
  ws.on("close", () => {
    console.log(`🔴 User disconnected. Session: ${sessionId}`);
  });

  // -----------------------------------------------------------
  // Handle WebSocket errors
  // -----------------------------------------------------------
  ws.on("error", (err) => {
    console.error(`⚠️ WebSocket error (Session: ${sessionId}):`, err.message);
  });
});

// -----------------------------------------------------------
// Basic HTTP route — health check endpoint
// Visit http://localhost:8080 to verify server is running
// -----------------------------------------------------------
app.get("/", (req, res) => {
  res.send("✅ Chatbot Backend Server is running!");
});

// -----------------------------------------------------------
// Start the server
// -----------------------------------------------------------
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`🚀 Server is running at: http://localhost:${PORT}`);
  console.log(`🔌 WebSocket is ready at: ws://localhost:${PORT}`);
});