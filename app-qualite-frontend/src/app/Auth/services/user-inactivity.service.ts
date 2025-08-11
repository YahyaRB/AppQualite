import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SessionExpiredDialogComponent } from '../session-expired-dialog/session-expired-dialog.component';
import { TokenStorageService } from './token-storage.service';
import { Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserInactivityService implements OnDestroy {
  private timeoutId: any;
  private readonly timeoutMs = 60 * 60 * 1000; // 60 minutes
  private isDialogOpen = false;
  private isMonitoring = false;
  private routerEventsSubscription: Subscription;

  private readonly activityEvents = ['mousemove', 'keydown', 'click', 'scroll'];
  private boundHandler: () => void;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private tokenStorage: TokenStorageService,
    private ngZone: NgZone
  ) {
    this.boundHandler = () => this.ngZone.run(() => this.resetTimer());

    this.routerEventsSubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.handleRouteChange(event.url);
      }
    });
  }

  ngOnDestroy(): void {
    this.routerEventsSubscription?.unsubscribe();
    this.stopMonitoring();
  }

  startMonitoring(): void {
    if (this.isMonitoring || this.router.url === '/Login') {
      return;
    }

    console.log('[Inactivity] Monitoring started');
    this.isMonitoring = true;

    this.activityEvents.forEach(event =>
      window.addEventListener(event, this.boundHandler)
    );

    this.resetTimer();
  }

  stopMonitoring(): void {
    if (!this.isMonitoring) {
      return;
    }

    clearTimeout(this.timeoutId);
    this.activityEvents.forEach(event =>
      window.removeEventListener(event, this.boundHandler)
    );
    this.isMonitoring = false;

    console.log('[Inactivity] Monitoring stopped');
  }

  private handleRouteChange(url: string): void {
    if (url === '/Login') {
      this.stopMonitoring();
    } else if (!this.isMonitoring) {
      this.startMonitoring();
    }
  }

  private resetTimer(): void {
    if (this.router.url === '/Login') {
      return;
    }

    clearTimeout(this.timeoutId);
    console.log('[Inactivity] Timer reset');
    this.timeoutId = setTimeout(() => this.handleInactivity(), this.timeoutMs);
  }

  private handleInactivity(): void {
    if (this.isDialogOpen || this.router.url === '/Login') {
      return;
    }

    console.log('[Inactivity] Timeout reached — session expired');

    this.isDialogOpen = true;
    this.tokenStorage.signOut();

    this.ngZone.run(() => {
      const dialogRef = this.dialog.open(SessionExpiredDialogComponent, {
        disableClose: true,
        width: '400px',
        panelClass: 'custom-dialog-white'
      });

      dialogRef.afterClosed().subscribe(() => {
        this.isDialogOpen = false;
        this.router.navigate(['/Login']);
      });
    });
  }
}
