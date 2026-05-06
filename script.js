// Speech to Text
function startRecording() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

  recognition.start();

  recognition.onresult = function(event) {
    document.getElementById("text").value =
      event.results[0][0].transcript;
  };
}

// Text to Speech
function speak() {
  const text = document.getElementById("text").value;

  const speech = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(speech);
}