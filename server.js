/**
 * @description Server-side Node.js with Express code responsible for managing API requests and integrating with OpenAI.
 * - This code sets up a basic Express.js server that serves static files from a public directory.
 * - It includes a route for the root path ('/') to serve an HTML file.
 * - Additionally, there is a POST endpoint /getChatbotResponse that receives a user message, 
 *   utilizes an OpenAI API wrapper (OpenAIAPI), generates a chatbot response using the OpenAI API, 
 *   and sends the response back to the client. 
 * - The server listens on a specified port 3000, and a message is logged to the console 
 *   when the server is successfully running.
 * */ 

// Disables TLS certificate validation (⚠️ not recommended for production—use only for testing).
process.env["NODE_TLS_REJECT_UNAUTHORIZED"]=0;
// Loads web server framework.
const express = require('express');
// for working with file paths
const path = require('path');
// Load custom module to talk to OpenAI.
const { OpenAIAPI } = require('./openai');

// Creates an Express app and sets the port (defaults to 3000 if not set in environment).
const app = express();
const port = process.env.PORT || 3000;

// Serves static files (HTML, CSS, JS) from the public folder.
app.use(express.static(path.join(__dirname, 'public')));
// Parses incoming JSON requests.
app.use(express.json());

// ***Define ROUTES***
// Serves the main HTML file when the user visits the root URL.
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handles POST requests from the client. Extracts the user's message from the request body.
app.post('/getChatbotResponse', async (req, res) => {
    const userMessage = req.body.userMessage;

    // Calls custom OpenAI module to generate a chatbot response.
    const chatbotResponse = await OpenAIAPI.generateResponse(userMessage);

    // Send the response back to the client
    res.json({ chatbotResponse });
});

// Starts the server and logs the port it's running on.
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});