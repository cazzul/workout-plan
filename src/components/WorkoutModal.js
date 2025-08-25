import React from 'react';
import { getRandomQuote } from '../workoutData';

const WorkoutModal = ({ isOpen, onClose, workout, date }) => {
  if (!isOpen || !workout) return null;

  const formatDate = (date) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const motivationalQuote = getRandomQuote();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        
        <div className="modal-header">
          <h2>{workout.title}</h2>
          <div className="date">{formatDate(date)}</div>
          <p>{workout.description}</p>
        </div>

        {/* Motivational Quote */}
        <div className="phase" style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '1.1rem', margin: '0' }}>💪 Daily Motivation</h3>
          <p style={{ margin: '8px 0 0 0', fontStyle: 'italic' }}>"{motivationalQuote}"</p>
        </div>

        {/* Display each workout separately */}
        {workout.workouts.map((workoutSection, index) => (
          <div key={index} className="workout-section">
            <h3>{workoutSection.name}</h3>
            
            {/* Warm-up Section */}
            {workoutSection.warmup && workoutSection.warmup.length > 0 && (
              <>
                <h4>Warm-up (5-10 min)</h4>
                <ul className="workout-list">
                  {workoutSection.warmup.map((exercise, warmupIndex) => (
                    <li key={warmupIndex}>{exercise}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Main Workout Section */}
            <h4>Main Session</h4>
            <ul className="workout-list">
              {workoutSection.main.map((exercise, mainIndex) => (
                <li key={mainIndex}>{exercise}</li>
              ))}
            </ul>

            {/* Stretching Section */}
            <h4>Stretching & Recovery</h4>
            <ul className="workout-list">
              {workoutSection.stretches.map((stretch, stretchIndex) => (
                <li key={stretchIndex}>{stretch}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* Special notes for MTB days */}
        {(workout.title.includes('MTB') || workout.title.includes('Optional')) && (
          <div className="goal">
            <strong>Important Note:</strong> Only do MTB if you're not fatigued and your body feels capable. Listen to your body and prioritize recovery when needed. The goal is sustainable progress, not burnout.
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutModal; 