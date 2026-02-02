const questionInput = document.getElementById('questionInput');
const askButton = document.getElementById('askButton');
const answerOutput = document.getElementById('answerOutput');

const textToSummarize = document.getElementById('textToSummarize');
const summarizeButton = document.getElementById('summarizeButton');
const summaryOutput = document.getElementById('summaryOutput');

const ideaInput = document.getElementById('ideaInput');
const ideaButton = document.getElementById('ideaButton');
const ideasOutput = document.getElementById('ideasOutput');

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

let isLoading=false;
const setButtonsDisabled = (state) => {
  askButton.disabled = state;
  summarizeButton.disabled = state;
  ideaButton.disabled = state;
};

const handleAPICall = async (prompt, outputElement) => {
  if(isLoading)return;
  isLoading=true;
  setButtonsDisabled(true);
  try {
    outputElement.textContent = 'Loading...';
    const response = await callGeminiAPI(prompt);
    outputElement.textContent = response;
  } catch (error) {
    outputElement.textContent = `Error: ${error.message}`;
  }finally{
    isLoading=false;
    setButtonsDisabled(false);
  }
};


askButton.addEventListener('click', () => {
  const question = questionInput.value.trim();
  if (!question) {
    answerOutput.textContent = 'Please enter a question.';
    return;
  }
  const prompt = `Answer this question: ${question}`;
  handleAPICall(prompt, answerOutput);
});


summarizeButton.addEventListener('click', () => {
  const text = textToSummarize.value.trim();
  if (!text) {
    summaryOutput.textContent = 'Please enter text to summarize.';
    return;
  }                                                                                                                                       
  const prompt = `Summarize this text: ${text}`;
  handleAPICall(prompt, summaryOutput);
});


ideaButton.addEventListener('click', () => {
  const ideaRequest = ideaInput.value.trim();
  if (!ideaRequest) {
    ideasOutput.textContent = 'Please enter a topic for ideas.';
    return;
  }
  const prompt = `Generate ideas about: ${ideaRequest}`;
  handleAPICall(prompt, ideasOutput);
});