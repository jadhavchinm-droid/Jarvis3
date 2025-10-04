// ====== CONFIG ======
const GEMINI_API_KEY = "AIzaSyDGQq52p5dOpEgGABByN_OpFfC44hLW5DI";  // Replace with your Gemini API key
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";

// ====== UI ELEMENTS ======
const output = document.getElementById("output");
const startBtn = document.getElementById("startBtn");

// ====== SPEECH RECOGNITION ======
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = "en-US";

startBtn.addEventListener("click", () => {
  recognition.start();
  output.textContent = "Listening...";
});

recognition.onresult = async (event) => {
  const text = event.results[0][0].transcript;
  output.textContent = "You said: " + text;
  await askGemini(text);
};

// ====== GEMINI API CALL ======
async function askGemini(prompt) {
  try {
    const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    console.log(data);

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't process that.";
    output.textContent = reply;

    // Speak response
    const speech = new SpeechSynthesisUtterance(reply);
    speech.lang = "en-US";
    speech.pitch = 1.1;
    speech.rate = 1;
    speechSynthesis.speak(speech);

  } catch (error) {
    console.error(error);
    output.textContent = "Error: Could not connect to Gemini.";
  }
}
