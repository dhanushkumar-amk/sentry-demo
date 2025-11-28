// src/sentry.js
import * as Sentry from "@sentry/react";

// src/sentry.js  (final version)
Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],

  tracesSampleRate: import.meta.env.DEV ? 1.0 : 0.2,     // 100% dev, 20% prod
  replaysSessionSampleRate: import.meta.env.DEV ? 0.1 : 0.05,
  replaysOnErrorSampleRate: 1.0,

  environment: import.meta.env.DEV ? 'development' : 'production',
});
