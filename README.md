# Interactive Workout Plan

A React-based interactive workout calendar that displays your personalized workout routine from August 25 to December 4, 2025.

## Features

- **Interactive Calendar**: Click any day to see detailed workout information
- **Complete Workout Details**: Includes warm-up, main session, and stretching for each day
- **Smart Workout Logic**: Automatically combines lifting and running based on your schedule
- **MTB Integration**: Optional MTB rides when you're not fatigued
- **Responsive Design**: Works on all devices with minimalistic styling

## Workout Schedule

- **Sunday**: Rest
- **Monday**: Push + Tempo Run
- **Tuesday**: Pull
- **Wednesday**: Legs + Interval Run
- **Thursday**: Legs
- **Friday**: Active Rest (MTB if not fatigued)
- **Saturday**: Upper + Long Run

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   The app will automatically open at `http://localhost:3000`

## Usage

1. **View Calendar**: See your complete workout schedule from Aug 25 - Dec 4, 2025
2. **Click Any Day**: Get detailed workout information including:
   - Warm-up routine (5-10 min)
   - Main workout session
   - Stretching and recovery exercises
3. **MTB Notes**: Special reminders about when MTB rides are appropriate

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/
│   └── WorkoutModal.js    # Modal component for workout details
├── App.js                 # Main application component
├── workoutData.js         # Workout data and logic
├── index.js              # React entry point
└── index.css             # Main stylesheet
```

## Customization

- **Workout Data**: Modify `workoutData.js` to change exercises, sets, or routines
- **Schedule**: Update the `getWorkoutForDay` function to change your weekly schedule
- **Styling**: Edit `index.css` to modify colors, fonts, or layout

## Technologies Used

- React 18
- Modern JavaScript (ES6+)
- CSS Grid and Flexbox
- Responsive design principles

## Notes

- MTB rides are designed to be optional and should only be done when you're not fatigued
- The app automatically calculates the correct workout for each day based on your schedule
- All dates are accurate for 2025 calendar
- The design is minimalistic with neutral colors (black, white, gray, cream, brown) 