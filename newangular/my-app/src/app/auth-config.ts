import { Configuration, LogLevel } from '@azure/msal-browser';


// MSAL configuration object for Azure AD authentication
// This configuration is used to initialize the MSAL instance
// It includes the client ID, authority (tenant ID), redirect URI, cache settings,
// and system logger options for logging MSAL events.
// The client ID is the unique identifier for your Azure AD application.
// The authority is the URL of the Azure AD tenant.
// The redirect URI is the URL where the user will be redirected after authentication.
// The cache settings specify where the authentication state will be stored (localStorage in this case).
export const msalConfig: Configuration = {
  auth: {
    clientId: 'db6efdfb-13a3-4358-aec5-63e7bffced1e',
    authority: 'https://login.microsoftonline.com/e052215e-01d0-4088-96e5-a40149cb75a3',
    redirectUri: 'http://localhost:4200',
  },
  cache: {
    cacheLocation: 'localStorage',
    storeAuthStateInCookie: true,
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) return;
        switch (level) {
          case LogLevel.Error: console.error(message); break;
          case LogLevel.Info: console.info(message); break;
          case LogLevel.Verbose: console.debug(message); break;
          case LogLevel.Warning: console.warn(message); break;
        }
      },
    },
  },
};