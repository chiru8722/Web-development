// src/components/GuidanceExplorer.jsx

import React, { useState } from 'react';
import { guidanceData } from '../data';
import { supabase } from '../supabaseClient';

function GuidanceExplorer({ session, onShowLogin }) { // MODIFIED: Receive onShowLogin function
  const [currentNodeId, setCurrentNodeId] = useState(guidanceData.startNodeId);
  const currentNode = guidanceData.nodes[currentNodeId];

  const handleSaveFavorite = async () => {
    if (!session) {
      // MODIFIED: If not logged in, alert and show the login page
      alert('Please log in to save favorites!');
      onShowLogin(); 
      return;
    }

    try {
      const { data, error } = await supabase
        .from('favorites')
        .insert([{ user_id: session.user.id, node_id: currentNodeId }]);

      if (error) {
        if (error.code === '23505') {
          alert('You have already saved this favorite!');
        } else {
          throw error;
        }
      } else {
        alert('Favorite saved!');
      }
    } catch (error) {
      console.error('Error saving favorite:', error);
      alert('Could not save favorite.');
    }
  };

  const handleOptionClick = (nextId) => {
    setCurrentNodeId(nextId);
  };

  const renderContent = (contentItem, index) => {
    // ... (renderContent function is unchanged)
    switch (contentItem.type) {
      case 'paragraph':
        return <p key={index} className="fs-5">{contentItem.text}</p>;
      case 'heading':
        return <h4 key={index} className="mt-4">{contentItem.text}</h4>;
      default:
        return null;
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
          <h2 className="card-title mb-0">{currentNode.title}</h2>
          {currentNode.options.length <= 2 && currentNodeId !== 'root' && (
            <button className="btn btn-outline-warning btn-sm" onClick={handleSaveFavorite}>
              ☆ Save
            </button>
          )}
        </div>
        <div className="card-text">{currentNode.content.map(renderContent)}</div>
        <hr />
        <div className="d-grid gap-2">
          <h5 className="mt-3">Choose an option to continue:</h5>
          {currentNode.options.map((option, index) => (
            <button key={index} className="btn btn-outline-primary text-start" onClick={() => handleOptionClick(option.nextId)}>
              {option.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GuidanceExplorer;