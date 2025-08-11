import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {UtilisateurService} from "../../Services/utilisateur.service";

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit{
  myFormUser:FormGroup;
  emailExist:boolean=false;
constructor(private formBuilder: FormBuilder,
            private userService:UtilisateurService) {
}
  onSubmit() {
/*  const emailUser=this.myFormUser.value.email;
   this.userService.existeByEmail(this.myFormUser.value.email).subscribe(data=>{
     if(data){

     }else{
       alert('Existe pas');
     }
   });*/

    this.userService.forgetPassword(this.myFormUser.value.email).subscribe(data=>
      alert('ok')
    );

  }
  private initmyForm() {
    this.myFormUser = this.formBuilder.group({
      email:['',Validators.required],
    });
  }

  ngOnInit(): void {
    this.initmyForm();
  }
}
