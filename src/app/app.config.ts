import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { provideHttpClient } from '@angular/common/http';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://bumpchadcxmnrihxvvyg.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1bXBjaGFkY3htbnJpaHh2dnlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3NTIzNTUsImV4cCI6MjA5NjMyODM1NX0.vis6ve_G4rRA6yaOeioux-gcoOYorsEu3U6rCtdpiRE',
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  }
)

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: 'SUPABASE', useValue: supabase }
  ]
};
