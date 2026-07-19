# Secure AI-Powered Chat API Gateway

## Overview

This project is a secure API gateway built using Express.js that accepts chat messages, validates and sanitizes user input, authenticates requests using Basic Authentication, forwards safe input to the Gemini LLM using the Gemini SDK, and logs all requests and responses for auditing.

---

## Features

- Express.js REST API
- POST /chat endpoint
- Basic Authentication
- Input validation
- Input sanitization
- Gemini SDK integration
- Request and response logging
- Error handling
- Environment variable support using dotenv

---

## Technologies Used

- Node.js
- Express.js
- Gemini SDK
- dotenv

---

## Project Structure

```
Secure-AI-Chat-Gateway
│
├── middleware
│   ├── auth.js
│   └── validate.js
│
├── logs
│   └── requests.log
│
├── app.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000

GEMINI_API_KEY=YOUR_API_KEY

API_USERNAME=admin
API_PASSWORD=12345
```

Start the server

```bash
npm run dev
```

---

## API Endpoint

### POST /chat

Authentication

Basic Authentication

Username

```
admin
```

Password

```
12345
```

Sample Request

```json
{
  "message": "What is Artificial Intelligence?"
}
```

Sample Response

```json
{
  "success": true,
  "response": "Artificial Intelligence (AI) is..."
}
```

---

## Security Measures

- Basic Authentication
- Input Validation
- Input Sanitization
- Environment Variables
- Request Logging
- Error Handling

---

## Author

Shoaib Alam