// src/App.jsx

import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Navbar from './components/Navbar'; // NEW: Import Navbar
import GuidanceExplorer from './components/GuidanceExplorer';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard'; // NEW: Import Dashboard

function App() {
  const [session, setSession] = useState(null);
  // NEW state variables to control which "page" is visible
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      // When user logs in or out, hide login/dashboard pages and show the main guide
      setShowLogin(false);
      setShowDashboard(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  let content;
  if (showLogin) {
    content = <AuthPage />;
  } else if (showDashboard && session) {
    content = <Dashboard session={session} onBack={() => setShowDashboard(false)} />;
  } else {
    content = <GuidanceExplorer session={session} onShowLogin={() => setShowLogin(true)} />;
  }

  return (
    <div className="container my-5">
      {/* The Navbar is always visible, but its buttons change */}
      <Navbar 
        session={session} 
        onShowLogin={() => setShowLogin(true)} 
        onShowDashboard={() => setShowDashboard(true)} 
      />
      <main className='mt-4'>
        {content}
      </main>
    </div>
  );
}

export default App;