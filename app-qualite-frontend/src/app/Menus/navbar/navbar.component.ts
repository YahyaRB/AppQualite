import {Component, Input} from '@angular/core';
import {Router} from "@angular/router";
import {TokenStorageService} from "../../Auth/services/token-storage.service";
import {GlobalService} from "../../Auth/services/global.service";
import {Iuser} from "../../Services/Interfaces/iuser";
import {UpperCasePipe} from "@angular/common";
import {ROLES_ADMIN, ROLES_ADMIN_QUALITE, ROLES_ADMINISTRATION} from "../../Roles";
import {RoleService} from "../../Services/role.service";
import {IdleTimeoutService} from "../../Auth/services/idle-timeout.service";


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input()
  userCon:Iuser;
  constructor(private router:Router,
              private tokenStorage:TokenStorageService,
              private idleService: IdleTimeoutService,
              public globalVariableService:GlobalService,
              private roleService:RoleService) {}

  logout(): void {
    this.tokenStorage.signOut();
    this.idleService.stopWatching();
    this.router.navigateByUrl('/Login');
  }

  protected readonly UpperCasePipe = UpperCasePipe;

  hasRoleGroup(rolesToCheck:string[]):boolean {
    return this.roleService.hasRoleGroup(rolesToCheck);
  }

  hasRole(roleToCheck: string):boolean {
    return this.roleService.hasRole(roleToCheck);
  }

  protected readonly ROLES_ADMINISTRATION = ROLES_ADMINISTRATION;
  protected readonly ROLES_ADMIN = ROLES_ADMIN;
    protected readonly ROLES_ADMIN_QUALITE = ROLES_ADMIN_QUALITE;
}
