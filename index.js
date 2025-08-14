// Main entry point for the message generator library
// This file can be required by other Node.js applications

function generateMessage(type = 'greeting') {
  const messages = {
    greeting: ['Hello!', 'Hi there!', 'Welcome!', 'Good day!'],
    farewell: ['Goodbye!', 'See you later!', 'Take care!', 'Until next time!'],
    encouragement: ['You can do it!', 'Keep going!', 'Stay strong!', 'Believe in yourself!']
  };
  
  const messageArray = messages[type] || messages.greeting;
  const randomIndex = Math.floor(Math.random() * messageArray.length);
  return messageArray[randomIndex];
}

module.exports = {
  generateMessage
};