// src/pages/AuthPage.jsx

import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '../supabaseClient';

const AuthPage = () => {
  return (
    // We are replacing the bootstrap grid with our own simple container
    <div className="auth-container"> 
      <div className="card shadow-lg">
        <div className="card-body p-5">
          <h2 className="card-title text-center mb-4">Welcome</h2>
          <Auth
            supabaseClient={supabase}
            appearance={{ theme: ThemeSupa }}
            providers={['google', 'github']}
            theme="dark"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthPage;