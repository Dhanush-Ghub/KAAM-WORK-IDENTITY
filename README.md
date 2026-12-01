# KAAM

**Your Work Deserves an Identity.**

KAAM is a multilingual, voice-first professional identity platform for India's informal workforce. It enables skilled workers to create professional profiles, document their skills and experience, maintain work histories, and build credibility through customer feedback and recorded work evidence.

The platform is designed for electricians, plumbers, carpenters, painters, mechanics and other skilled professionals who often rely on informal networks and word-of-mouth recommendations.

By simplifying digital interaction through voice, KAAM aims to make professional identity and work recognition accessible across language and digital literacy barriers.

## How It Works

### For Workers

1. **Create a professional identity** — Register through guided voice interaction or manual input and receive a unique KAAM ID.
2. **Build a professional profile** — Document skills, experience, specializations and preferred working locations.
3. **Record completed work** — Describe completed jobs naturally through voice. AI extracts and organizes the information into structured work records.
4. **Request customer confirmation** — Initiate a confirmation request for completed work.
5. **Build credibility** — Develop a professional reputation through confirmed work history and customer ratings.

### For Customers

1. Search for skilled workers based on profession and location using voice or text.
2. Explore professional profiles, skills, experience and work evidence summaries.
3. Confirm completed work and provide feedback through the customer confirmation workflow.

## Features

- Unique digital professional identity.
- Conversational AI-assisted registration.
- Voice interaction in English, Hindi, Kannada and Telugu.
- Natural language-based job recording.
- Structured work and payment records.
- Customer confirmation and rating workflows.
- Evidence-based credibility scoring.
- Voice-assisted worker discovery.
- Persistent professional profiles and work histories.

## Credibility Score

KAAM distinguishes self-declared professional experience from recorded work evidence.

The provisional credibility score is calculated out of 100 using the following criteria:

| Criterion | Weight |
|---|---:|
| Customer-confirmed completed jobs | 50% |
| Unique customers | 20% |
| Customer work-quality ratings | 30% |

The rating contribution accounts for both average customer ratings and the number of reviews.

Customer ratings are displayed separately on a five-star scale. Self-declared experience and unconfirmed jobs do not contribute to the credibility score.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | SQLite, SQLAlchemy |
| AI | Google Gemini 3.5 Flash-Lite |
| Voice | Web Speech API, Speech Synthesis |
| Deployment | Docker Compose, Nginx |

## Getting Started

### Prerequisites

- Docker Desktop or Docker Engine with Docker Compose.
- A compatible web browser.
- Microphone access for voice interaction.

### Running Locally

1. Clone or download the repository.
2. Start Docker.
3. Open a terminal in the project root directory.
4. Build and start the application using:

```bash
docker compose up --build
```

5. Open **http://localhost:3000** in your browser.
6. Register a worker profile to explore the application.

No API keys or environment configuration files are required for basic application startup.

### Enabling AI Features

1. Obtain a Gemini API key from Google AI Studio.
2. Create a `.env` file inside the `backend` directory.
3. Configure the following environment variables:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

4. Start the application with AI enabled:

```bash
docker compose --env-file backend/.env up --build -d
```

Gemini is required for intelligent voice extraction and conversational form completion. Manual registration, work documentation and standard worker discovery remain available without it.

## Current Development Status

KAAM is a functional prototype with persistent data storage and multilingual AI-assisted interaction.

Mobile OTP authentication and customer confirmations currently operate through simulated verification workflows.

The demonstration OTP is `123456`.

Independent customer authentication, real SMS delivery, government identity verification and production-grade security are not yet implemented. The credibility scoring model remains provisional.

## Future Development

- Real mobile authentication and customer verification.
- Telephone-based registration and interaction.
- Expanded regional language support.
- Portable and shareable professional credentials.
- Integration with worker communities and vocational training institutions.

## Vision

KAAM aims to establish a portable professional identity for informal workers, enabling their skills, experience and completed work to contribute to a lasting professional reputation.

## License

See the [LICENSE](LICENSE) file for details.