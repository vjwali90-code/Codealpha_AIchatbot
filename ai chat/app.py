from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Chatbot response function
def chatbot_response(message):

    message = message.lower()

    if "hello" in message or "hi" in message:
        return "Hello! How can I help you?"

    elif "your name" in message:
        return "I am your AI Chatbot."

    elif "how are you" in message:
        return "I am fine. How are you?"

    elif "what is python" in message:
        return "Python is a programming language."

    elif "bye" in message:
        return "Goodbye! Have a nice day."

    else:
        return "Sorry, I don't understand your question."


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Receive user message
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    message = data.get("message", "").strip()

    if not message:
        return jsonify({"reply": "Please enter a message."})

    reply = chatbot_response(message)

    return jsonify({"reply": reply})


# Run application
if __name__ == "__main__":
    app.run(debug=True)