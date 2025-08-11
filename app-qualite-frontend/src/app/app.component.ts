import {Component, OnDestroy, OnInit} from '@angular/core';
import {TokenStorageService} from "./Auth/services/token-storage.service";
import {GlobalService} from "./Auth/services/global.service";
import {Iuser} from "./Services/Interfaces/iuser";
import {Router} from "@angular/router";
import {IdleTimeoutService} from "./Auth/services/idle-timeout.service";


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit,OnDestroy{
  userConnected:Iuser;
  showWarning = false;
  timeRemaining = 0;
  constructor(public globalVariableService:GlobalService,
              private tokenStorage:TokenStorageService,
              public router: Router,
              private idleTimeoutService: IdleTimeoutService) {
  }

  ngOnInit(): void {
    if (this.isUserLoggedIn()) {
      this.idleTimeoutService.startWatching();
    }
    this.userConnected=this.tokenStorage.getUser();
  }
  ngOnDestroy() {
    // Arrêter la surveillance lors de la destruction du composant
    this.idleTimeoutService.stopWatching();
  }
  private isUserLoggedIn(): boolean {
    // Vérifier si l'utilisateur est connecté (adapter selon votre logique d'auth)
    return !!localStorage.getItem('authToken');
  }
  isLoginRoute(): boolean {
    const hiddenRoutes = ['/Login', '/ForgotPassword', '/ResetPassword'];
    return hiddenRoutes.includes(this.router.url);
  }
}
