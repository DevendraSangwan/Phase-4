const Output = document.getElementById('Output');
const GEMINI_API_KEY = 'jsonplaceholder.typicode.com/todos/1';  
const PLACEHOLDER_API_URL = 'https://jsonplaceholder.typicode.com/todos/1';

const callGeminiAPI = async (prompt) => {
  try {
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (data.candidates && data.candidates.length > 0 &&
        data.candidates[0].content && data.candidates[0].content.parts &&
        data.candidates[0].content.parts.length > 0) {
      return data.candidates[0].content.parts[0].text;
    }

    throw new Error('No response generated from AI');
  } catch (error) {
    throw new Error(`Failed to get AI response: ${error.message}`);
  }
};

const handleAPICall = async (prompt, outputElement) => {
  try {
    outputElement.textContent = 'Loading...';
    const response = await callGeminiAPI(prompt);
    outputElement.textContent = response;
  } catch (error) {
    outputElement.textContent = `Error: ${error.message}`;
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    Output.textContent = "Loading...";
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    Output.textContent = '';
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        Output.innerHTML += `<p>${key}: ${data[key]}</p>`;
      }
    }
  } catch (error) {
    Output.textContent = `Error fetching data: ${error.message}`;
  }
});

