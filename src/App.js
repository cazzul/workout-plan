import React, { useState } from 'react';
import WorkoutModal from './components/WorkoutModal';
import { getWorkoutForDay } from './workoutData';

function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Generate calendar data for Aug 25 - Dec 4, 2025
  const generateCalendarDays = () => {
    const days = [];
    const startDate = new Date(2025, 7, 24); // August 24, 2025 (Sunday)
    const endDate = new Date(2025, 11, 4);   // December 4, 2025
    
    let currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      const dayOfWeek = currentDate.getDay();
      const workout = getWorkoutForDay(dayOfWeek, currentDate);
      
      days.push({
        date: new Date(currentDate),
        workout: workout,
        isWorkout: workout.title !== 'Rest Day',
        isRest: workout.title === 'Rest Day'
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();

  const handleDayClick = (day) => {
    setSelectedDate(day.date);
    setSelectedWorkout(day.workout);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
    setSelectedWorkout(null);
  };

  const getDayClass = (day) => {
    if (day.isRest) return 'rest';
    if (day.isWorkout) return 'workout';
    return '';
  };

  const getDayContent = (day) => {
    if (day.isRest) {
      return <div className="rest-text">Rest</div>;
    }
    
    if (day.workout.title.includes('Birthday')) {
      return <div className="birthday">Birthday Run!</div>;
    }
    
    // Extract the main workout type for display
    let workoutType = day.workout.title;
    if (workoutType.includes('+')) {
      workoutType = workoutType.split('+')[0].trim();
    }
    
    return <div className="workout-type">{workoutType}</div>;
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Workout Plan</h1>
        <p>August 25 - December 4, 2025</p>
      </div>

      <div className="overview">
        <h2>Plan Overview</h2>
        <div className="overview-grid">
          <div className="overview-item">
            <h3>Sunday</h3>
            <p>Rest</p>
          </div>
          <div className="overview-item">
            <h3>Monday</h3>
            <p>Push + Tempo Run</p>
          </div>
          <div className="overview-item">
            <h3>Tuesday</h3>
            <p>Pull</p>
          </div>
          <div className="overview-item">
            <h3>Wednesday</h3>
            <p>Interval Run + Optional MTB</p>
          </div>
          <div className="overview-item">
            <h3>Thursday</h3>
            <p>Legs</p>
          </div>
          <div className="overview-item">
            <h3>Friday</h3>
            <p>Active Rest (MTB if not fatigued)</p>
          </div>
          <div className="overview-item">
            <h3>Saturday</h3>
            <p>Upper + Long Run</p>
          </div>
        </div>
        
        <div className="schedule">
          <strong>Note:</strong> MTB rides are optional and should only be done when you're not fatigued and your body feels capable. Listen to your body and prioritize recovery.
        </div>
      </div>

      <div className="calendar">
        <h2>Workout Calendar</h2>
        <div className="calendar-grid">
          <div className="calendar-header">Sun</div>
          <div className="calendar-header">Mon</div>
          <div className="calendar-header">Tue</div>
          <div className="calendar-header">Wed</div>
          <div className="calendar-header">Thu</div>
          <div className="calendar-header">Fri</div>
          <div className="calendar-header">Sat</div>
          
          {calendarDays.map((day, index) => (
            <div
              key={index}
              className={`calendar-day ${getDayClass(day)}`}
              onClick={() => handleDayClick(day)}
            >
              <div className="date">{day.date.getDate()}</div>
              {getDayContent(day)}
            </div>
          ))}
        </div>
      </div>

      <WorkoutModal
        isOpen={isModalOpen}
        onClose={closeModal}
        workout={selectedWorkout}
        date={selectedDate}
      />
    </div>
  );
}

export default App; 