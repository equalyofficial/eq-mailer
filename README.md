# Equally Mailer

Production-ready REST API for sending emails via Gmail SMTP on behalf of **equally.dev**.

## Quick Start

```bash
# 1. Install dependencies
npm install
# 2. Create your .env file
cp .env.example .env
# 3. Start the server
npm start
```

## Environment Variables

| Variable     | Description                                                                 |
| ------------ | --------------------------------------------------------------------------- |
| `API_KEY`    | Secret key clients must send as a Bearer token                              |
| `EMAIL_USER` | Gmail address used to send emails                                          |
| `EMAIL_PASS` | Gmail **App Password** (generate at https://myaccount.google.com/apppasswords) |
| `PORT`       | Server port (default: `3000`)                                              |

## Endpoints

### `GET /health`

Health check — no authentication required.

```json
{ "status": "ok", "service": "equaly-mailer", "timestamp": "..." }
```

### `POST /send-email`

Send emails to one or more recipients. **Requires** `Authorization: Bearer <API_KEY>`.

**Request body:**

```json
{
  "to": ["alice@example.com", "bob@example.com"],
  "subject": "Hello from Equally",
  "html": "<h1>Welcome!</h1>",
  "text": "Welcome!"
}
```

**Success response (200):**

```json
{ "success": true, "sent": 2 }
```

**Partial failure (207):**

```json
{
  "success": false,
  "sent": 1,
  "failed": 1,
  "errors": [{ "recipient": "bad@example.com", "error": "..." }]
}
```

## Project Structure

```
src/
├── app.js                # Entry point — Express server
├── middlewares/
│   └── auth.js           # Bearer token validation
├── routes/
│   └── email.js          # POST /send-email route + validation
└── services/
    └── mailer.js         # Nodemailer transporter + send logic
```

## Rate Limiting

100 requests per 15 minutes per IP. Exceeding the limit returns:

```json
{ "success": false, "error": "Too many requests — please try again later" }
```
Test 


