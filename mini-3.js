const Button=document.getElementById('Button');
const Output=document.getElementById('Output');

const GEMINI_API_KEY = 'AIzaSyBBSBTLG70a5MXBuHW8Btwkjoc7L4ddk8Y'; 
// my API key 
const GEMINI_API_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${GEMINI_API_KEY}`;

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

Button.addEventListener('click', () => {
  const prompt = 'Give me ONE short, positive affirmation. It must be different from previous ones. Do not repeat affirmations.Keep it simple and motivating.';
  handleAPICall(prompt, Output);
});


// window.addEventListener('load', () => {  
//  Output.textContent = 'You are doing great today';
//   const prompt = `Give me a  positive affirmation.`;
//   handleAPICall(prompt,Output);
   
// });