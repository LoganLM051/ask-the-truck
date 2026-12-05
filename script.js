// URL to postman proxy
const proxyURL = "https://proxy-key-6tkd.onrender.com/chat";
// get elements from html
const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");
// askTruck async function 
async function askTruck() {
    // if statement for empty questions
    if (questionBox.value.trim() === ""){
        statusText.textContent = "Type a question first. ";
        return;
    }
// clearing out old ansewrs
    answer.textContent = "";
// Thinking message, or loading message when ask is clicked
    statusText.textContent = "Thinking...";

    try {
        // POST message when "Ask" is clicked, answered through proxyURL const
    const response = await fetch(proxyURL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({message: questionBox.value})
    });

    const data = await response.json();
    console.log(data);

    if(!response.ok){
        statusText.textContent = data.error;
    }

    answer.textContent = data.reply;

    statusText.textContent = "";

    
    } catch (error) {
        statusText.textContent = "Can't reach the proxy try again in a minute.";
    }
}

askButton.addEventListener("click", askTruck);

