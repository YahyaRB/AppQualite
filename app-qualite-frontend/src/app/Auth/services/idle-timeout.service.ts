// idle-timeout.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, fromEvent, merge, timer } from 'rxjs';
import { debounceTime, map, switchMap, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class IdleTimeoutService {
  private readonly IDLE_TIME = 60 * 60 * 1000; // 60 minutes en millisecondes
  private idleTimer$ = new BehaviorSubject<boolean>(false);
  private isUserActive = true;

  constructor(private router: Router) {}

  startWatching() {
    // Événements à surveiller pour détecter l'activité utilisateur
    const userActivity$ = merge(
      fromEvent(document, 'mousedown'),
      fromEvent(document, 'mousemove'),
      fromEvent(document, 'keypress'),
      fromEvent(document, 'scroll'),
      fromEvent(document, 'touchstart'),
      fromEvent(document, 'click')
    );

    // Surveiller l'activité utilisateur avec debounce
    userActivity$.pipe(
      debounceTime(1000), // Évite les événements trop fréquents
      tap(() => this.resetTimer()),
      switchMap(() => timer(this.IDLE_TIME)),
      tap(() => this.handleIdle())
    ).subscribe();

    // Démarrer le timer initial
    this.resetTimer();
  }

  private resetTimer() {
    this.isUserActive = true;
    this.idleTimer$.next(false);
  }

  private handleIdle() {
    if (this.isUserActive) {
      this.isUserActive = false;
      this.logout();
    }
  }

  private logout() {
    // Nettoyer les données de session
    localStorage.removeItem('authToken');
    sessionStorage.clear();

    // Afficher un message à l'utilisateur (optionnel)
    //alert('Session expirée due à l\'inactivité. Vous allez être redirigé vers la page de connexion.');

    // Rediriger vers la page de login
    this.router.navigate(['/login']);
  }

  stopWatching() {
    this.idleTimer$.complete();
  }
}
