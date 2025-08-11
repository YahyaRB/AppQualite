import {Component, Input} from '@angular/core';
import {UpperCasePipe} from "@angular/common";
import {Iuser} from "../../Services/Interfaces/iuser";
import {TokenStorageService} from "../../Auth/services/token-storage.service";
import {GlobalService} from "../../Auth/services/global.service";
import {ROLES_ADMIN, ROLES, ROLES_ADMINISTRATION, ROLES_CHANTIER, ROLES_ADMIN_QUALITE} from "../../Roles";
import {RoleService} from "../../Services/role.service";
import {window} from "rxjs";

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input()
  userCon:Iuser;
    protected readonly UpperCasePipe = UpperCasePipe;
  constructor(private roleService: RoleService,
              private storageService:TokenStorageService) {}
  hasRole(roles: string[]): boolean {
    for (let i=0;i<roles.length;i++){
      if(this.storageService.hasRole(roles[i])){
        return true
      }
    }
    return false;
  }

  protected readonly ROLES = ROLES;
  protected readonly ROLES_ADMINISTRATION = ROLES_ADMINISTRATION;
  protected readonly ROLES_CHANTIER = ROLES_CHANTIER;
  protected readonly ROLES_ADMIN = ROLES_ADMIN;

    protected readonly ROLES_ADMIN_QUALITE = ROLES_ADMIN_QUALITE;

  hasRoleGroup(rolesToCheck:string[]):boolean {
    return this.roleService.hasRoleGroup(rolesToCheck);
  }

  protected readonly window = window;


}
