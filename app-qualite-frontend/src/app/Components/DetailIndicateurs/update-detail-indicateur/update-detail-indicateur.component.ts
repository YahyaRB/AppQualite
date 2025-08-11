import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild} from '@angular/core';
import {Iindicateur} from "../../../Services/Interfaces/iindicateur";
import {Iservice} from "../../../Services/Interfaces/iservice";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {IndicateurService} from "../../../Services/indicateur.service";
import {ListeIndicateursComponent} from "../../Indicateurs/liste-indicateurs/liste-indicateurs.component";
import {NotificationService} from "../../../Services/notification.service";
import {RoleService} from "../../../Services/role.service";
import {EMPTY, switchMap, take} from "rxjs";
import {Idetailindicateur} from "../../../Services/Interfaces/idetailindicateur";
import {DetailindicateurService} from "../../../Services/detailindicateur.service";
import {ListeDetailIndicateursComponent} from "../liste-detail-indicateurs/liste-detail-indicateurs.component";
import {DatePipe} from "@angular/common";

@Component({
  selector: 'app-update-detail-indicateur',
  templateUrl: './update-detail-indicateur.component.html',
  styleUrls: ['./update-detail-indicateur.component.css'],
  providers:[DatePipe]
})
export class UpdateDetailIndicateurComponent   implements OnInit,OnChanges {
  @ViewChild('closebutton') closebutton;
  @Output() updateEffectue = new EventEmitter<void>();
  @Input()
  public detailIndicateur: Idetailindicateur;
  @Input()
  listeServices: Iservice[] = [];
  listeIndicateurs: Iindicateur[] = [];
  listeDetailIndicateur: Idetailindicateur[] = [];
  myFormUpdate: FormGroup;
  indicateurExist: boolean = false;
  dateToday: Date;
currentYear = new Date().getFullYear();
availableYears: number[] = [];
  constructor(private detailIndicateurService: DetailindicateurService,
              private formBuilder: FormBuilder,
              private detailIndicateurC: ListeDetailIndicateursComponent,
              private notifyService: NotificationService,
              private roleService: RoleService,
              private indicateurService: IndicateurService) {
  }

  onUpdateDetail(): void {
    if (this.myFormUpdate.invalid) { return; }

    const { dateDetail, valeur,periode, indicateur, donneesCalcule } = this.myFormUpdate.value;
    const [anneeStr, moisStr] = dateDetail.split('-');
    const annee = +anneeStr;
    const mois = +moisStr;
    const detIdCourant = this.detailIndicateur.id;

    // 1. Récupérer l'objet indicateur complet
    this.indicateurService.getById(indicateur).pipe(
      take(1),
      // 2. Enchaîner sur le contrôle d'unicité
      switchMap(indicateurSelect =>
        this.detailIndicateurService.existsDetailForIndicateurForUpdate(
          annee,
          periode,
          indicateurSelect.id,
          detIdCourant
        ).pipe(
          take(1),
          // 3. Si doublon, erreur, sinon on retourne l'objet créé ici
          switchMap(exists => {
            if (exists) {
              this.notifyService.showError(
                'Un détail avec cette année et ce mois existe déjà pour cet indicateur.',
                'Erreur'
              );
              return EMPTY;
            }
            // 4. Préparation du payload conforme à Idetailindicateur
            const payload: Idetailindicateur = {
              annee,
              mois,
              // periode,
              valeur,
              donneesCalcule,
              indicateur: indicateurSelect
            };
            return this.detailIndicateurService.update(payload, detIdCourant);
          })
        )
      )
    ).subscribe(() => {
      this.notifyService.showSuccess(
        'Détail modifié avec succès !',
        'Modification Détail'
      );
      this.initmyUpdateForm();
      setTimeout(() => {
        this.updateEffectue.emit();
        this.closebutton.nativeElement.click();
      }, 400);
    });
  }


  ngOnChanges(changes: SimpleChanges): void {
    if (this.detailIndicateur) {
      this.listeIndicateursFromServiceSelected()
      this.affectUsertoForm(this.detailIndicateur.id);
    }

  }

  ngOnInit(): void {
    this.dateToday = new Date;
    this.initmyUpdateForm();
    const startYear = 2010;
    const endYear = this.currentYear;
  this.availableYears = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);
  }

  private initmyUpdateForm() {
    this.myFormUpdate = this.formBuilder.group({

      indicateur: [null, Validators.required],
      dateDetail: ['', Validators.required],
      periode:['', Validators.required],
      valeur: ['', Validators.required],
      donneesCalcule: ['', Validators.required],
      service: [[], Validators.required],

    });
  }

  private affectUsertoForm(id: number) {
console.log("Le detail a modifier est : ", this.detailIndicateur)
    const annee = this.detailIndicateur.annee;
    // const mois = this.detailIndicateur.mois.toString().padStart(2, '0');  // "04"
    // const yyyymm = `${annee}-${mois}`;                                     // "2025-04"

    this.myFormUpdate.setValue({
      service: this.detailIndicateur.indicateur.service.id,
      indicateur: this.detailIndicateur.indicateur.id,
      // dateDetail: yyyymm,
      valeur: this.detailIndicateur.valeur,
      donneesCalcule: this.detailIndicateur.donneesCalcule,


    });

  }

  onMaterialGroupChange($event: Event) {

  }

  hasRoleGroup(rolesToCheck: string[]): boolean {
    return this.roleService.hasRoleGroup(rolesToCheck);
  }

  onValueChangeService(newValue) {

    if (this.myFormUpdate.value.service) {
      this.indicateurService.getByServiceId(this.myFormUpdate.value.service).subscribe(data => {
        this.listeIndicateurs = data
      });
    }

  }
  listeIndicateursFromServiceSelected() {


      this.indicateurService.getByServiceId(this.detailIndicateur.indicateur.service.id).subscribe(data => {
        this.listeIndicateurs = data
      });
    }

}
