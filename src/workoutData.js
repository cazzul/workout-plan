export const motivationalQuotes = [
  "Nobody cares. Train harder.",
  "Your excuses don't lift the bar.",
  "Discipline is the weapon. Use it.",
  "Comfort is the enemy. Get uncomfortable.",
  "The barbell doesn't care about your feelings.",
  "If you quit now, you'll still be weak tomorrow.",
  "Pain is the toll. Strength is the reward.",
  "Earn your sleep. Earn your respect.",
  "Suffer today or suffer forever.",
  "Be the kind of beast your demons fear.",
  "You're not tired. You're just soft.",
  "Your mind quits before your body does.",
  "Sweat is just weakness leaving your body.",
  "Champions train. Losers complain.",
  "Discipline > Motivation. Every time.",
  "The grind doesn't care if you're tired.",
  "Shut up and put the weight up.",
  "The clock is ticking. Do the work.",
  "Weakness is a choice. So is strength.",
  "Your competition is working while you're whining.",
  "No comfort, no progress.",
  "Sacrifice now or regret later.",
  "Nobody's coming to save you. Save yourself.",
  "If it doesn't scare you, it won't change you.",
  "The pain is real, so are the results.",
  "You don't rise to the occasion, you fall to your training.",
  "The iron doesn't lie.",
  "Don't count the reps. Make the reps count.",
  "Every excuse makes you weaker.",
  "Be your own drill sergeant.",
  "Fear is temporary. Weakness is forever.",
  "The weight won't move itself.",
  "Stop negotiating with weakness.",
  "No one cares how you feel. They care if you show up.",
  "Build yourself in silence. Let strength be the noise.",
  "Pain builds character. Weakness destroys it.",
  "Your body can take it. It's your mind that's soft.",
  "Excuses don't burn calories.",
  "You're either hungry or you're lying.",
  "Be the wolf, not the sheep.",
  "Respect is earned in the dark when no one's watching.",
  "Winners bleed. Losers quit.",
  "Shut your mouth and move your feet.",
  "Grind now, glory later.",
  "The man who loves walking goes farther than the man who loves the destination.",
  "The pain you feel today is the strength you need tomorrow.",
  "Discipline is the ultimate self-respect.",
  "If it was easy, everyone would do it.",
  "Your muscles don't care about your excuses.",
  "Stop wishing. Start working.",
  "Nothing works unless you do.",
  "Your comfort zone is your coffin.",
  "Don't let weakness rent space in your head.",
  "Tired? Good. That means you're working.",
  "It's supposed to hurt.",
  "Pain is the price of admission.",
  "This isn't for everyone. That's the point.",
  "Your demons don't sleep. Neither can you.",
  "Be the storm your fears can't survive.",
  "Stop quitting on yourself.",
  "Comfort won't make you strong.",
  "Crawl if you must, but don't quit.",
  "Every drop of sweat is a step closer.",
  "Don't talk about it. Be about it.",
  "Discipline sharpens the blade. Use it.",
  "Soft times create weak men. Don't be one.",
  "Every rep is a fight. Win it.",
  "The only easy day was yesterday.",
  "Fear the man who never skips training.",
  "The grind doesn't forgive laziness.",
  "Strong mind. Strong body. Strong life.",
  "Do it tired. Do it broken. Do it anyway.",
  "You're not owed results. Earn them.",
  "Outwork your old self every day.",
  "The war is with you. Win it."
];

export const workoutData = {
  rest: {
    title: "Rest Day",
    description: "Active recovery and stretching",
    workouts: [
      {
        name: "Active Recovery",
        warmup: [],
        main: [
          "Light walking or gentle stretching",
          "Focus on recovery and mobility",
          "Stay hydrated and get adequate sleep"
        ],
        stretches: [
          "Gentle neck stretches - 30s each side",
          "Shoulder rolls - 10 forward, 10 backward",
          "Cat-cow stretch - 1 min",
          "Child's pose - 2 min",
          "Gentle hip circles - 30s each direction"
        ]
      }
    ]
  },

  push: {
    title: "Push Day",
    description: "Chest, shoulders, and triceps focus",
    workouts: [
      {
        name: "Push Day",
        warmup: [
          "Arm circles (forward/backward) - 1 min",
          "Band pull-aparts - 2×15",
          "Push-ups - 2×10",
          "Light DB overhead press - 2×12",
          "Dynamic chest stretch - 30s/side"
        ],
        main: [
          "Bench Press - 4×6–8",
          "Overhead Press - 3×8",
          "Incline Dumbbell Press - 3×8–10",
          "Lateral Raises - 3×12–15",
          "Dips - 3×AMRAP",
          "Overhead Triceps Extension - 3×12"
        ],
        stretches: [
          "Doorway chest stretch - 30s/side",
          "Overhead triceps stretch - 30s/side",
          "Shoulder cross-body stretch - 30s/side",
          "Child's pose - 1 min"
        ]
      }
    ]
  },

  pull: {
    title: "Pull Day",
    description: "Back, biceps, and rear delts focus",
    workouts: [
      {
        name: "Pull Day",
        warmup: [
          "Jump rope or light row - 2 min",
          "Scapular pull-ups - 2×10",
          "Band face pulls - 2×15",
          "Inverted rows - 2×8",
          "Dynamic lat stretch - 30s/side"
        ],
        main: [
          "Deadlift (or Rack Pulls) - 4×5",
          "Pull-ups - 4×AMRAP",
          "Barbell Row - 3×8",
          "Face Pulls - 3×12–15",
          "Hammer Curls - 3×10–12",
          "Incline Dumbbell Curls - 3×10–12"
        ],
        stretches: [
          "Lat stretch (on bar or wall) - 30s/side",
          "Seated forward fold - 45s",
          "Neck stretch - 30s/side",
          "Cat-cow stretch - 1 min"
        ]
      }
    ]
  },

  legs: {
    title: "Leg Day",
    description: "Quads, hamstrings, and glutes focus",
    workouts: [
      {
        name: "Leg Day",
        warmup: [
          "Jumping jacks or bike - 2 min",
          "Walking lunges - 2×12 steps",
          "Bodyweight squats - 2×15",
          "Hip circles - 30s each way",
          "Leg swings (front/back, side/side) - 10/leg"
        ],
        main: [
          "Squat - 4×6–8",
          "Romanian Deadlift - 3×8–10",
          "Bulgarian Split Squat - 3×10/leg",
          "Hip Thrust - 3×10–12",
          "Walking Lunges - 2×20 steps",
          "Calf Raises - 3×15–20"
        ],
        stretches: [
          "Standing quad stretch - 30s/leg",
          "Seated hamstring stretch - 30s/leg",
          "Figure-4 glute stretch - 30s/leg",
          "Calf stretch - 30s/leg",
          "Hip flexor lunge stretch - 30s/leg"
        ]
      }
    ]
  },

  upper: {
    title: "Upper Day",
    description: "Upper body compound focus",
    workouts: [
      {
        name: "Upper Day",
        warmup: [
          "Row machine or jog - 2 min",
          "Band external rotations - 2×12",
          "Push-ups - 2×10",
          "Pull-aparts - 2×15",
          "Dynamic shoulder stretch - 30s/side"
        ],
        main: [
          "Incline Barbell Press - 4×8",
          "Weighted Pull-ups - 4×6–8",
          "Dumbbell Shoulder Press - 3×8–10",
          "Dumbbell Row - 3×10/side",
          "Barbell Curl - 3×10",
          "Rope Pushdowns - 3×12–15"
        ],
        stretches: [
          "Chest wall stretch - 30s/side",
          "Overhead triceps stretch - 30s/side",
          "Lat stretch - 30s/side",
          "Seated spinal twist - 30s/side"
        ]
      }
    ]
  },

  tempRun: {
    title: "Tempo Run",
    description: "Building endurance and pace",
    workouts: [
      {
        name: "Tempo Run",
        warmup: [
          "Brisk walk or light jog - 2 min",
          "High knees - 30s",
          "Butt kicks - 30s",
          "Leg swings - 10/leg",
          "Skipping bounds - 30s"
        ],
        main: [
          "15-25 min at 9:45-10:15 pace",
          "Keep conversation possible",
          "Focus on steady rhythm",
          "Gradually increase pace if feeling strong"
        ],
        stretches: [
          "Standing quad stretch - 30s/leg",
          "Hamstring stretch - 30s/leg",
          "Calf stretch - 30s/leg",
          "Hip flexor stretch - 30s/leg",
          "Figure-4 glute stretch - 30s/leg"
        ]
      }
    ]
  },

  intervalRun: {
    title: "Interval Run",
    description: "Speed work and anaerobic conditioning",
    workouts: [
      {
        name: "Interval Run",
        warmup: [
          "Brisk walk or light jog - 2 min",
          "High knees - 30s",
          "Butt kicks - 30s",
          "Leg swings - 10/leg",
          "Skipping bounds - 30s"
        ],
        main: [
          "6-8 × 1 min hard / 1 min jog",
          "Hard intervals at 8:00-8:30 pace",
          "Recovery jogs at 10:30-11:00 pace",
          "Focus on form during hard intervals"
        ],
        stretches: [
          "Standing quad stretch - 30s/leg",
          "Hamstring stretch - 30s/leg",
          "Calf stretch - 30s/leg",
          "Hip flexor stretch - 30s/leg",
          "Figure-4 glute stretch - 30s/leg"
        ]
      }
    ]
  },

  longRun: {
    title: "Long Run",
    description: "Building endurance and mental toughness",
    workouts: [
      {
        name: "Long Run",
        warmup: [
          "Brisk walk or light jog - 2 min",
          "High knees - 30s",
          "Butt kicks - 30s",
          "Leg swings - 10/leg",
          "Skipping bounds - 30s"
        ],
        main: [
          "Progressive mileage based on week",
          "Keep conversation possible throughout",
          "Start slow and build pace gradually",
          "Focus on consistent rhythm and breathing"
        ],
        stretches: [
          "Standing quad stretch - 30s/leg",
          "Hamstring stretch - 30s/leg",
          "Calf stretch - 30s/leg",
          "Hip flexor stretch - 30s/leg",
          "Figure-4 glute stretch - 30s/leg"
        ]
      }
    ]
  },

  mtbRide: {
    title: "MTB Ride",
    description: "Endurance ride - Zone 2 (if not fatigued)",
    workouts: [
      {
        name: "MTB Ride",
        warmup: [
          "Easy pedaling - 3 min",
          "Short standing sprints - 3×10s",
          "Dynamic hip openers - 30s/side",
          "Arm circles - 1 min"
        ],
        main: [
          "1.5-2 hours at comfortable pace (~9-11 mph avg)",
          "Keep heart rate conversational",
          "Focus on smooth cadence (~80-90 rpm)",
          "Goal: aerobic base + fat adaptation"
        ],
        stretches: [
          "Hip flexor stretch - 30s/leg",
          "Calf stretch - 30s/leg",
          "Cat-cow stretch - 1 min",
          "Chest stretch on wall - 30s/side",
          "Seated spinal twist - 30s/side"
        ]
      }
    ]
  },

  activeRest: {
    title: "Active Rest",
    description: "Light activity and recovery (MTB if not fatigued)",
    workouts: [
      {
        name: "Active Rest",
        warmup: [
          "Gentle walking or light cycling - 5 min",
          "Arm circles - 30s",
          "Hip circles - 30s each direction"
        ],
        main: [
          "Light walking or gentle cycling",
          "Optional: MTB ride if feeling fresh",
          "Focus on movement, not intensity",
          "Listen to your body"
        ],
        stretches: [
          "Gentle neck stretches - 30s each side",
          "Shoulder rolls - 10 forward, 10 backward",
          "Cat-cow stretch - 1 min",
          "Child's pose - 2 min",
          "Gentle hip circles - 30s each direction"
        ]
      }
    ]
  }
};

export const getWorkoutForDay = (dayOfWeek, date) => {
  const dayMap = {
    0: 'rest',      // Sunday
    1: 'push',      // Monday
    2: 'pull',      // Tuesday
    3: 'intervalRun', // Wednesday - CHANGED to Interval Run
    4: 'legs',      // Thursday
    5: 'activeRest', // Friday
    6: 'upper'      // Saturday
  };

  const baseWorkout = dayMap[dayOfWeek];
  
  // Add running workouts based on your schedule
  if (baseWorkout === 'push') {
    return {
      ...workoutData[baseWorkout],
      title: "Push + Tempo Run",
      workouts: [
        ...workoutData[baseWorkout].workouts,
        ...workoutData.tempRun.workouts
      ]
    };
  } else if (baseWorkout === 'intervalRun') { // Wednesday
    return {
      ...workoutData[baseWorkout],
      title: "Interval Run + Optional MTB (if not fatigued)",
      workouts: [
        ...workoutData[baseWorkout].workouts,
        {
          name: "Optional MTB Ride",
          warmup: workoutData.mtbRide.workouts[0].warmup,
          main: [
            "ONLY if you're NOT fatigued",
            "1.5-2 hours at comfortable pace (~9-11 mph avg)",
            "Keep heart rate conversational",
            "Focus on smooth cadence (~80-90 rpm)"
          ],
          stretches: workoutData.mtbRide.workouts[0].stretches
        }
      ]
    };
  } else if (baseWorkout === 'legs') { // Thursday
    return workoutData[baseWorkout];
  } else if (baseWorkout === 'activeRest') { // Friday
    return {
      ...workoutData[baseWorkout],
      title: "Active Rest (MTB if not fatigued)"
    };
  } else if (baseWorkout === 'upper') { // Saturday
    return {
      ...workoutData[baseWorkout],
      title: "Upper + Long Run",
      workouts: [
        ...workoutData[baseWorkout].workouts,
        ...workoutData.longRun.workouts
      ]
    };
  } else if (baseWorkout === 'pull') {
    return workoutData[baseWorkout];
  } else if (baseWorkout === 'rest') {
    return workoutData[baseWorkout];
  }

  return workoutData[baseWorkout];
};

export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
  return motivationalQuotes[randomIndex];
}; 