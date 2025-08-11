import { Injectable } from '@angular/core';
import {CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { GlobalService } from '../services/global.service';
import {IdleTimeoutService} from "../services/idle-timeout.service";



@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(  private idleTimeoutService: IdleTimeoutService,
    private tokenstorage: TokenStorageService,
    private router: Router,
    public globalVariableService:GlobalService
  ) {}
  canActivate( route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const isAuthenticated = this.isUserLoggedIn();
    if (!this.tokenstorage.isLoggedIn()) {
      this.tokenstorage.signOut(); // Nettoyer les données locales
      this.globalVariableService.isLogged=false;
      this.router.navigate(['/Login']);
      return false;
    } else {
      this.idleTimeoutService.startWatching();
      this.globalVariableService.isLogged=true;
      return this.isAtuhorized(route);
    }
  }
  private isAtuhorized(route: ActivatedRouteSnapshot): boolean {

    const expectedRoles = route.data['expectedRoles'];
    if(expectedRoles>0){
      const userRoles: any = this.tokenstorage.getRoles();
      for (let i = 0; i < userRoles.length; i++) {
        for (let j = 0; j < expectedRoles.length; j++) {
          if ( userRoles[i] === expectedRoles[j]) {

            return true;
          }
        }
      }
      return false;
    }
    else{
      return true;
    }

  }
  private isUserLoggedIn(): boolean {
    return !!localStorage.getItem('authToken');
  }
}
