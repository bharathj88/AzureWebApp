import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { MsalService, MSAL_INSTANCE, MsalGuard, MsalBroadcastService } from '@azure/msal-angular';
import { msalConfig } from './auth-config';
import { PublicClientApplication, InteractionType } from '@azure/msal-browser';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HttpClientModule } from '@angular/common/http';
import { MSAL_GUARD_CONFIG, MsalGuardConfiguration } from '@azure/msal-angular';

// MSALInstanceFactory function creates a new instance of PublicClientApplication with the provided msalConfig
// MSALGuardConfigFactory function returns a configuration object for the MsalGuard
// The MsalGuardConfiguration specifies the interaction type and the scopes required for authentication
export function MSALInstanceFactory() {
  return new PublicClientApplication(msalConfig);
}
// The MSAL Guard configuration factory function returns an object that specifies the interaction type
//  and the scopes for the authentication request
// The interaction type is set to Redirect, which means the user will be redirected to the 
// Azure AD login page for authentication
// The authRequest object specifies the scopes that the application is requesting access to, 
// in this case, the user_impersonation scope for the API with the specified client ID
// This configuration is used by the MsalGuard to protect routes and ensure that the user 
// is authenticated before accessing certain parts of the application
// The MSAL Guard is used to protect routes in the Angular application, ensuring that 
// only authenticated users can access certain components or pages
// The MSAL Guard configuration is set to use redirect interaction type and the specified scopes
export function MSALGuardConfigFactory(): MsalGuardConfiguration {
  return {
    interactionType: InteractionType.Redirect, // InteractionType.Redirect
    authRequest: {
      scopes: ['api://27179d85-9fb8-4890-97d9-fdcd1a10b0d4/user_impersonation'] // or your API scopes
    }
  };
}
// The MSAL instance is created using the PublicClientApplication class
// The MSAL Guard configuration is set to use redirect interaction type and the specified scopes
// The MSAL Service, MSAL Guard, and MSAL Broadcast Service are provided for use in the application
// The HttpClientModule is imported to enable HTTP requests in the application
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    importProvidersFrom(HttpClientModule),
    {
      provide: MSAL_INSTANCE,
      useFactory: MSALInstanceFactory
    },
    {
      provide: MSAL_GUARD_CONFIG,
      useFactory: MSALGuardConfigFactory
    },
    MsalService,
    MsalGuard,
    MsalBroadcastService
  ]
};
// This configuration sets up the Angular application to use MSAL for authentication with Azure AD
// It includes the necessary providers for routing, animations, and MSAL services.