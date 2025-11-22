import { Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';
import { MsalService } from '@azure/msal-angular';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private msalService: MsalService) {}

  canActivate(): boolean {
    const account = this.msalService.instance.getActiveAccount();
    const roles = account?.idTokenClaims?.roles || [];
    console.log("roles",roles);
    // Check if the user has the 'premium' role
    // You can change 'premium' to any role you want to check
    // For example, if you want to check for 'Admin', change it to 'Admin 
    return roles.includes('basic'); // Change 'Admin' to your required role
  }
}