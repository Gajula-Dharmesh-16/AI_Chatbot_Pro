import json
import random

with open("responses.json", "r", encoding="utf-8") as file:
    responses = json.load(file)

def get_response(message):

    message = message.lower()

    for keyword, reply in responses.items():

        if keyword in message:
            return random.choice(reply)

    return """
Sorry, I don't know the answer yet.

Try asking about:

• Python
• HTML
• CSS
• JavaScript
• Flask
• AI
• Machine Learning
• Internship
• Career
"""