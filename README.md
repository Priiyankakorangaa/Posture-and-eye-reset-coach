# Posture & Eye-Reset Coach

A simple, camera-free web app to help people who spend hours on laptops manage screen fatigue. Instead of using a webcam or wearables, it pairs focus timers with quick end-of-day check-ins and gives practical break pacing suggestions.

## Why I Built This
I spend a lot of time coding and studying on my laptop, and regular break timers are just too easy to ignore when you're busy. Most posture apps also ask for webcam access, which feels invasive. I wanted something lightweight and private that connects how long you sit with how tired your eyes and neck actually feel by the end of the day.

## Features
- **Focus & reset timer:** Pick 25, 45, or 60-minute work blocks with quick 20-second eye resets and short desk stretches.
- **Ergonomics checklist:** A one-time setup guide for screen height, lighting, and chair posture.
- **End-of-day check-in:** Quick 1–5 sliders to log eye fatigue, neck tightness, and wrist tension.
- **Quiet mode:** A one-click mute so alerts don't pop up during exams, classes, or calls.
- **Adherence tracker:** Keeps track of completed vs. snoozed breaks and shows weekly trends.

## AI Feature
I'm using the **Gemini API** for a simple break-timing optimizer. It looks at recent focus sessions, skipped breaks, and comfort logs to suggest better work lengths—for example, changing afternoon blocks from 60 minutes to 35 minutes. 

*Note: This app is only for building better desk habits. It is nonclinical and does not give any medical advice.*

## Tech Stack
- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Auth:** JWT
- **AI:** Gemini API
- **Deployment:** Vercel (frontend) and Render (backend)

## Progress
- [x] Week 1: Project brief, core features, and basic layout
- [ ] Timer, ergonomics checklist, and quiet mode
- [ ] Daily check-ins and saving session logs
- [ ] Gemini API integration for break suggestions
- [ ] Testing and deployment
