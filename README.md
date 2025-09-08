Smart Resume Builder with AI Suggestions
=======================================

This is a starter project for a Smart Resume Builder that includes:
- React frontend (simple form + preview)
- Node/Express backend with endpoints to save resumes and request AI suggestions
- Integration points for OpenAI GPT-3.5 (placeholder; add your API key)
- PDF export example (frontend uses window.print; backend has example export route)
- Sample resume PDF and a 1-2 page project report (report.pdf)

How to run
----------
1. Backend:
   - cd backend
   - npm install
   - set environment variable OPENAI_API_KEY in .env
   - node server.js

2. Frontend:
   - cd frontend
   - npm install
   - npm start

Notes
-----
- This repository is a minimal, educational starter. It contains placeholders and simple implementations.
- Replace the OpenAI placeholder request with your API key and follow OpenAI usage limits/security practice.