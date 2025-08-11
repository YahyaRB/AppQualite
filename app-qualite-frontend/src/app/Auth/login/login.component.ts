import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "../services/auth.service";
import { TokenStorageService } from "../services/token-storage.service";
import { Router } from "@angular/router";
import { first } from "rxjs";
import { GlobalService } from "../services/global.service";
import { NotificationService } from "../../Services/notification.service";
import { UtilisateurService } from "../../Services/utilisateur.service";
import {IdleTimeoutService} from "../services/idle-timeout.service";


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, OnDestroy {
  showPassword: boolean = false;
  myFormUser!: FormGroup;
  isLoggedIn = false;
  isLoginFailed = false;
  roles: string[] = [];

  constructor(
    private idleService: IdleTimeoutService,
      private notifyService: NotificationService,
      private formBuilder: FormBuilder,
      private tokenStorage: TokenStorageService,
      private router: Router,
      private authService: AuthService,
      private userService: UtilisateurService,
      public globalVariableService: GlobalService
  ) {}

  ngOnInit(): void {
    document.body.classList.add('login-page');
    this.globalVariableService.isLogged = false;
    this.initForm();
  }

  ngOnDestroy(): void {
    document.body.classList.remove('login-page');
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  private initForm(): void {
    this.myFormUser = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onAuthentification(): void {
    const { username, password } = this.myFormUser.value;

    this.userService.IsUserActif(username).pipe(first()).subscribe({
      next: isActive => {
        if (!isActive) {
          this.notifyService.showError("Votre compte est inactif. Veuillez contacter l'administrateur.", "Erreur");
          return;
        }

        this.authService.login(username, password).pipe(first()).subscribe({
          next: data => {
            console.log('Données reçues du backend:', data);

            if (!data.token) {
              this.notifyService.showError("Le serveur n'a pas retourné de jeton d'accès.", "Erreur");
              this.isLoginFailed = true;
              return;
            }

            this.tokenStorage.saveToken(data.token);  // <-- correction ici
            this.tokenStorage.saveUser(data);
            this.isLoginFailed = false;
            this.isLoggedIn = true;
            this.roles = data.roles || [];
            this.idleService.startWatching();
            this.router.navigate(['/Acceuil']).then(() => window.location.reload());
          },
          error: () => {
            this.isLoginFailed = true;
            this.notifyService.showError("Login ou mot de passe incorrect !", "Erreur");
          }
        });
      },
      error: () => {
        this.notifyService.showError("Erreur lors de la vérification du statut de l'utilisateur.", "Erreur");
      }
    });
  }
}
