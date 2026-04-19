# Real-time Chat Application with Google Dialogflow ES

## Overview
This project implements a Real-time Chat Application that communicates with Google Dialogflow ES. It fulfills the functional requirements of connecting a frontend client interface to a backend WebSocket server, which in turn acts as a bridge to Dialogflow ES. It provides a seamless real-time communication loop to handle conversational flows.

### Architecture
1. **Frontend (Chat UI)**: A simple HTML/JS interface that establishes a WebSocket connection to the backend. It offers real-time status updates, typing indicators, and message rendering.
2. **Backend Server (WebSocket)**: A Node.js and Express based server that listens for incoming WebSocket connections. 
3. **Dialogflow ES Integration**: The backend server uses the `@google-cloud/dialogflow` SDK to forward user messages to Dialogflow using REST/gRPC and retrieves the `fulfillmentText`.

## Prerequisites
- **Node.js** v14 or later installed on your system.
- A **Google Cloud Project** with the **Dialogflow API** enabled.
- The **Service Account Key** (`service-account.json`) from your Google Cloud project with Dialogflow Client access.

## Setup Instructions

### 1. Backend Setup
1. Open up a terminal and navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Make sure you have an `.env` file in the `Backend` directory.
   - Example contents of `.env`:
     ```env
     DIALOGFLOW_PROJECT_ID=your-dialogflow-project-id
     GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
     PORT=8080
     ```
   - Ensure your downloaded `service-account.json` file is placed inside the `Backend` directory.

4. Start the Server:
   ```bash
   node server.js
   ```
   *You should see a message indicating the server and WebSocket are ready.*

### 2. Frontend Setup
1. The frontend does not require any build tools.
2. Open the `Frontend` directory.
3. Simply open `index.html` directly in any modern web browser (Google Chrome, Firefox, Safari, Edge).
   - *Alternatively, you can use a live server extension (like VS Code Live Server) to serve it over localhost.*



