/**
 * @description Client-side JavaScript code to handle user input and initiate an API call to the OpenAI API.
 * - An event listener is attached to the submit button so that when the user clicks it, the code is executed.
 * - In the event listener callback function, we retrieve the user's input from the text input 
 *   element and display their message in the chat log.
 * - Next, we make an API request to the server with the user's message using the fetch() function, 
 *   specifying the appropriate endpoint on the server to receive this request.
 * - After receiving the response from the OpenAI API, we send it back to the client and display the chatbot's response 
 *   in the text area of the index.html file.
 * - We then append the response to the chat log on the front end, making the conversation visible on the UI (User Interface).
 * */ 

// DOM Element References -> Searches the HTML document for an element with the id chat-log (in this case a <div> element) 
// and storing a reference to it in the chatLog constant. This allows JavaScript to manipulate 
// or access the content or properties of that element later in the code.

// Grabs references to two HTML element:
// 1. where messages will be displayed
const chatLog = document.getElementById('chat-log');
// 2. the text input field where the user types their message
const userInput = document.getElementById('user-input');

/**
 * Function to send a message to the chatbot.
 * This function retrieves the user's input, displays it,
 * calls the OpenAI API to get the chatbot's response,
 * and clears the user input field.
 *
 * @returns {void}
 */
function sendMessage() {
    // Gets the current value (text) from the input field.
    const message = userInput.value;
    // Displays the user's message in the chat log.
    displayMessage('user', message);
    // Sends the message to the server to get a response from the chatbot.
    getChatbotResponse(message);
    // Clear user input field after sending the message.
    userInput.value = '';
}

/**
 * Function to display a message in the chat log.
 * 
 * @param {string} sender - The sender of the message.
 * @param {string} message - The content of the message.
 * @returns {void}
 */
function displayMessage(sender, message) {
    // create div element that will serve as a container for each chat message, and adds two classes: message and either user or chatbot.
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);

    // Creates a <p> tag and sets its text to the message content.
    const messageParagraph = document.createElement('p');
    messageParagraph.innerText = message;

    // Adds the <p> to the <div>, and then adds the <div> to the chat log.
    messageElement.appendChild(messageParagraph);
    chatLog.appendChild(messageElement);
}

/**
 * Fetches the chatbot's response from the server and displays it.
 *
 * @param {string} userMessage - The message sent by the user.
 * @returns {void}
 */
function getChatbotResponse(userMessage) {
    // Sends a POST request to the server at /getChatbotResponse with the user's message in JSON format.
    fetch('/getChatbotResponse', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userMessage }), // stringify - Converts a JavaScript value to a JavaScript Object Notation (JSON) string.
    })
    .then(response => response.json()) // Waits for the server's response, parses it as JSON, and displays the chatbot's reply.
    .then(data => {
        // Display chatbot's response
        displayMessage('chatbot', data.chatbotResponse);
    })
    .catch(error => console.error('Error:', error)); // Logs any errors that occur during the fetch request.
}



