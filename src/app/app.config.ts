import {
  ApplicationConfig,
  NgZone,
  inject,
  provideAppInitializer,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import posthog from 'posthog-js';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAppInitializer(() => {
      const ngZone = inject(NgZone);
      ngZone.runOutsideAngular(() => {
        posthog.init(environment.posthogKey, {
          api_host: environment.posthogHost,
          capture_pageview: 'history_change',
          capture_pageleave: true,
          capture_performance: { web_vitals: true },
        });
      });
    }),
  ],
};
