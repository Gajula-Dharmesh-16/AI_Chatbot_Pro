# AI Chatbot Pro

A keyword-based chatbot web application built with Flask, HTML, CSS and JavaScript. Users type a message in the browser and the chatbot replies from a set of predefined responses.

## Features

- Clean chat interface in the browser
- Keyword matching against a JSON file of responses
- Random reply selection when several answers exist for a topic
- Helpful fallback message listing topics it can talk about

## Tech Stack

- Python and Flask for the backend
- HTML, CSS and JavaScript for the chat interface
- JSON file for the chatbot responses

## Project Structure

- `app.py`: Flask server with the home page and the chat endpoint
- `chatbot.py`: logic that finds the best reply for a message
- `responses.json`: keywords and their replies
- `templates/` and `static/`: the web interface

## How to Run

```bash
pip install flask
python app.py
```

Then open `http://127.0.0.1:5000` in your browser.

## Author

Dharmesh Gajula
