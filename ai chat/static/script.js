async function sendMessage() {

    const input = document.getElementById("message");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    const userMsg = document.createElement("p");
    userMsg.className = "user";
    userMsg.textContent = message;
    chatBox.appendChild(userMsg);

    input.value = "";

    try {

        // Send message to Python
        const response = await fetch("/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        // Display chatbot response
        const botMsg = document.createElement("p");
        botMsg.className = "bot";
        botMsg.textContent = data.reply;

        chatBox.appendChild(botMsg);

    } catch (error) {

        const errorMsg = document.createElement("p");
        errorMsg.className = "bot";
        errorMsg.textContent = "Something went wrong.";

        chatBox.appendChild(errorMsg);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}