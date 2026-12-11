# NutriMate AI — Your Personal AI Nutrition Planner

**Plan · Track · Eat Healthy · Live Better**

A responsive, health-safety-conscious AI nutrition planning web application supporting both **Pakistani** home-cooked meals (chapati, daal, chana, biryani, sabzi, dahi) and **International** recipes.

## Features
- **Dashboard & Calorie/Macro Calculator** (`/`) — BMR/TDEE estimates, meal swapping, and 1-click meal logging.
- **Authentication & Onboarding** (`/login`, `/signup`, `/profile`) — Dietary pattern, cuisine, budget, dislikes, and strict allergen exclusions.
- **AI Meal Planner** (`/planner`) — 7-day meal schedule with `localStorage` persistence.
- **Nutrition Tracker** (`/tracker`) — Food diary, macros, and water intake.
- **Food Scanner** (`/scanner`) — Consent-gated meal photo analysis with editable food & portion estimates.
- **Recipes & Smart Grocery List** (`/recipes`, `/grocery`) — Filter by cuisine, diet, and ingredients.
- **AI Nutrition Assistant** (`/assistant`), **Progress** (`/progress`), and **Settings/Privacy** (`/settings`) with JSON data export & deletion.

## Local Development

### Frontend (Next.js)
```bash
npm install
npm run dev
```

### Backend (Optional FastAPI)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
