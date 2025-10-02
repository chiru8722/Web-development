// src/pages/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { guidanceData } from '../data'; // We need this to get the titles

function Dashboard({ session, onBack }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFavorites = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('favorites')
          .select('node_id')
          .eq('user_id', session.user.id);

        if (error) throw error;
        
        // Let's get the full title for each saved node_id
        const favoritesWithTitles = data.map(fav => ({
            ...fav,
            title: guidanceData.nodes[fav.node_id]?.title || 'Unknown Favorite'
        }));
        
        setFavorites(favoritesWithTitles);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    };

    getFavorites();
  }, [session]);

  return (
    <div>
        <button className="btn btn-secondary mb-4" onClick={onBack}>← Back to Guide</button>
        <div className="card shadow-sm">
            <div className="card-body">
                <h2 className="card-title">My Saved Favorites</h2>
                <p>Welcome, {session.user.email}!</p>
                <hr/>
                {loading ? (
                    <p>Loading your favorites...</p>
                ) : favorites.length === 0 ? (
                    <p>You haven't saved any favorites yet.</p>
                ) : (
                    <ul className="list-group">
                        {favorites.map((fav, index) => (
                            <li key={index} className="list-group-item">{fav.title}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    </div>
  );
}

export default Dashboard;