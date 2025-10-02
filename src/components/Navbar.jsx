// src/components/Navbar.jsx

import React from 'react';
import { supabase } from '../supabaseClient';

// We receive session, and two functions to handle button clicks
function Navbar({ session, onShowLogin, onShowDashboard }) {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    // We might want to refresh or redirect the user after sign-out.
    // For now, the onAuthStateChange in App.jsx will handle it.
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 p-2 rounded shadow-sm">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">Career Guide</span>
        <div className="d-flex">
          {!session ? (
            // If user is NOT logged in, show Login button
            <button className="btn btn-primary" onClick={onShowLogin}>
              Login / Sign Up
            </button>
          ) : (
            // If user IS logged in, show Dashboard and Sign Out buttons
            <>
              <button className="btn btn-secondary me-2" onClick={onShowDashboard}>
                My Dashboard
              </button>
              <button className="btn btn-danger" onClick={handleSignOut}>
                Sign Out
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;