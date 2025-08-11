import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AcceuilComponent} from "./Components/acceuil/acceuil.component";
import {LoginComponent} from "./Auth/login/login.component";
import {AuthGuard} from "./Auth/guard/auth.guard";
import {ListeUtilisateursComponent} from "./Components/Utilisateurs/liste-utilisateurs/liste-utilisateurs.component";
import {ForgotPasswordComponent} from "./Auth/forgot-password/forgot-password.component";
import {ResetPasswordComponent} from "./Auth/reset-password/reset-password.component";
import {NavbarComponent} from "./Menus/navbar/navbar.component";
import {ROLES_ALL, ROLES_ADMIN, ROLES_ADMINISTRATION, ROLES_CHANTIER} from '../app/Roles';
import {ListeServicesComponent} from "./Components/Services/liste-services/liste-services.component";
import {ListeIndicateursComponent} from "./Components/Indicateurs/liste-indicateurs/liste-indicateurs.component";
import {
  ListeDetailIndicateursComponent
} from "./Components/DetailIndicateurs/liste-detail-indicateurs/liste-detail-indicateurs.component";
import {
  ListeValeurIndicateursComponent
} from "./Components/ValeurIndicateurs/liste-valeur-indicateurs/liste-valeur-indicateurs.component";
import {ChartIndicateurComponent} from "./Components/ValeurIndicateurs/chart-indicateur/chart-indicateur.component";
import {ExportAllIndicateursComponent} from "./Components/export-all-indicateurs/export-all-indicateurs.component";
import { ListeJournalAmeliorationComponent } from './Components/Journaux-amelioration/liste-journal-amelioration/liste-journal-amelioration.component';
import { ExportAllJournalComponent } from './Components/ExportJournals/export-all-journal/export-all-journal.component';



const routes: Routes = [

  { path: 'Login', component: LoginComponent },
  {path: 'Acceuil', component: AcceuilComponent,
    canActivate: [ AuthGuard ]},
  {path: '', component: AcceuilComponent,
    canActivate: [ AuthGuard ]},
  {path: 'Utilisateurs', component: ListeUtilisateursComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMIN }},
  {path: 'Services', component: ListeServicesComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMINISTRATION }},
  {path: 'Indicateurs', component: ListeIndicateursComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMINISTRATION }},
  {path: 'DetailIndicateurs', component: ListeDetailIndicateursComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMINISTRATION }},
  {path: 'ValeursIndicateur', component: ListeValeurIndicateursComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMIN }},
      {path: 'JournauxImelioration', component: ListeJournalAmeliorationComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMIN }},
  {path: 'chartIndicateur/:id', component: ChartIndicateurComponent ,
    canActivate: [ AuthGuard ]},
  {path: 'ExportIndicateurs', component: ExportAllIndicateursComponent ,
    canActivate: [ AuthGuard ], data: { expectedRoles: ROLES_ADMINISTRATION }},
  {path:'ExporterAllJournal', component: ExportAllJournalComponent},

  {path: 'ForgotPassword', component: ForgotPasswordComponent },
  {path: 'ResetPassword', component: ResetPasswordComponent },
  {path: 'navBar', component: NavbarComponent },



];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash:true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
