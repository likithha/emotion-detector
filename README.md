# Emotion Detector

An AI-based web application that detects emotions from text using the IBM Watson NLP library.

## Project Overview

This project is the final submission for the **Developing AI Applications with Python and Flask** course by IBM. It demonstrates skills in AI-based application development, Flask web deployment, unit testing, and static code analysis.

Emotion detection extends the concept of sentiment analysis by extracting finer emotions — like **joy**, **sadness**, **anger**, **disgust**, and **fear** — from text statements rather than simple polarity.

## Features

- Analyze text input and identify underlying emotions
- Identify the dominant emotion from the result
- Handle blank/invalid input with proper error messages
- Clean, user-friendly web interface
- Flask-based web deployment
- Packaged as a Python module (`EmotionDetection`)

## Technologies Used

- Python 3
- Flask
- IBM Watson NLP Library (via REST API)
- HTML / CSS / JavaScript
- PyLint (static code analysis)

## Project Structure

```
emotion-detector/
├── EmotionDetection/
│   ├── __init__.py
│   └── emotion_detection.py
├── static/
│   └── mywebscript.js
├── templates/
│   └── index.html
├── server.py
├── test_emotion_detection.py
└── README.md
```

## Setup & Run

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/emotion-detector.git
   cd emotion-detector
   ```

2. Install dependencies:
   ```bash
   pip install flask requests
   ```

3. Run the Flask server:
   ```bash
   python server.py
   ```

4. Open your browser and navigate to: `http://localhost:5000`

## Running Unit Tests

```bash
python -m unittest test_emotion_detection.py
```

## Static Code Analysis

```bash
pylint server.py
```

## Watson NLP API Details

- **URL**: `https://sn-watson-emotion.labs.skills.network/v1/watson.runtime.nlp.v1/NlpService/EmotionPredict`
- **Header**: `grpc-metadata-mm-model-id: emotion_aggregated-workflow_lang_en_stock`

## Sample Output

For input `"I love this new technology"`:
```json
{
  "anger": 0.025952177,
  "disgust": 0.022372011,
  "fear": 0.17840633,
  "joy": 0.61990315,
  "sadness": 0.20243862,
  "dominant_emotion": "joy"
}
```

## License

This project is for educational purposes as part of the IBM Developer Skills Network course.
