import {Iservice} from "./iservice";

export interface Iindicateur {
   id:number;
   libelle:string;
   axe:number;
   type_calcul:string;
   periodicite:string;
   objectif: string;
   valeurCible: number;
   formule_calcul:string;
   responsable_calcul:string;
   service:Iservice;
}
