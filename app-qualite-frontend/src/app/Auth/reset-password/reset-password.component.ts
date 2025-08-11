import {Component, OnInit} from '@angular/core';
import {UtilisateurService} from "../../Services/utilisateur.service";
import {ToastrService} from "ngx-toastr";
import {ActivatedRoute, Router} from "@angular/router";

import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {NotificationService} from "../../Services/notification.service";

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit{
  submitted = false;
  token : string;
  form : FormGroup;
  showPassword?: boolean = false;
  showconfirmPassword?: boolean = false;
  get f() { return this.form.controls; }
  constructor(public userService: UtilisateurService,
              public fb: FormBuilder,
              private notifyService: NotificationService,
              private router: Router,
              private route: ActivatedRoute,
             ) { }

  ngOnInit(): void {
   this.initMyForm();
    this.route.queryParams.subscribe(params => {
      this.token = params['token'];
    });
    this.f['token'].setValue(this.token);

  }



  initMyForm() {
    this.form = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmpassword: ['', [Validators.required, Validators.minLength(6)]],

    }, {validator: this.passwordMatchValidator});
  }

   passwordMatchValidator(formGroup: FormGroup) {
    const passwordControl = formGroup.get('password');
    const confirmPasswordControl = formGroup.get('confirmpassword');

    if (passwordControl.value !== confirmPasswordControl.value) {
      confirmPasswordControl.setErrors({passwordMismatch: true});
    } else {
      confirmPasswordControl.setErrors(null);
    }
  }

  onReset() {
    this.submitted = false;
    this.router.navigate(['/users']);
  }
  onSubmit() {

    this.submitted = true;
    this.userService.resetPassword(this.token,this.form.value.password).
    subscribe(data => {
      this.notifyService.showSuccess("Mot de passe modifié avec succés !!", "Modification Mot de passe");
        this.router.navigate(['/Login']);


    });

  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showconfirmPassword = !this.showconfirmPassword;
  }

}
