# SDG Challenge Studio

A clean, modern web application that helps students evaluate and refine project ideas for **Challenge-Based Learning (CBL)**, with every project founded on the **United Nations Sustainable Development Goals (UN SDGs)** and powered by **Google Gemini**.

## Features

- **Bring Your Own Google Gemini API Key**: Connects directly from your browser using the `@google/genai` SDK. Optionally keep the key in session memory or remember it in `localStorage`.
- **Gemini Model Selector**: Choose from `gemini-4-hydrogen` (default), `gemini-4-argon`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, or enter a custom model ID.
- **View & Edit Evaluation Prompt**: Inspect and customize the system prompt sent to Gemini, or reset to the default CBL + UN SDG rubric at any time.
- **UN SDG Foundation Strip**: Explore all 17 UN Sustainable Development Goals, optionally pin an anchor goal, or let Gemini auto-detect Primary and Secondary SDG alignments and target connections.
- **Comprehensive Evaluation Dashboard**:
  - Overall CBL + SDG Readiness Score (0–100) and tier
  - UN SDG Foundation status and goal/target mapping
  - 5-dimension rubric breakdown with scores and rationales
  - Challenge-Based Learning Canvas (*Engage → Investigate → Act*)
  - Key strengths, gaps/risks, and prioritized actionable recommendations
  - Copy Markdown report, export JSON, print, and browse recent evaluation history

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite in your browser, paste your Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey), select a model, and evaluate your project idea.
