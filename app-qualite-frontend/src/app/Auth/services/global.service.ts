import { Injectable } from '@angular/core';
import {Iuser} from "../../Services/Interfaces/iuser";
import {TokenStorageService} from "./token-storage.service";

@Injectable({
  providedIn: 'root'
})
export class GlobalService {


  public isLogged:boolean=false;
  public userConnected:Iuser=null;



}
