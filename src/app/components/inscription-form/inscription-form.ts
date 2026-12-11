import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-inscription-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './inscription-form.html',
  styleUrl: './inscription-form.css',
})
export class InscriptionForm {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private userService = inject(UserService);
  inscriptionForm!:FormGroup;
  users:any[]=[];

  ngOnInit():void{
    this.inscriptionForm = this.formBuilder.group({
      userName : ['', [Validators.required, Validators.minLength(3)]],
      userFirstName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      pwd : ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      confirmPwd : ['', Validators.required],
      gender: ['', [Validators.required]],
      country: ['', [Validators.required]],
      clothes: [false],
      accessoires: [false],
      newsletter: [false],
      cgv: [false]
    },
    {
      validators: this.passwordMatchValidator
    }
  );
  }

  // AbstractControl : Répresente un controle Angular, ici FormGroup
  passwordMatchValidator(inscriptionForm: AbstractControl){
    // Récupérer le mdp/confimre mdp
    const pwd =inscriptionForm.get('pwd')?.value;
    const confimrPwd = inscriptionForm.get('confirmPwd')?.value;

    // Vérifier s'ils sont identiques
    if (pwd !== confimrPwd){ return {passwordMismatch:true}};    

    // les 2 mdps sont identiques
    return null;
  }

  inscription(){
    console.log(this.inscriptionForm.value);
    
    const formValue = this.inscriptionForm.value;
    let interets = [];
    if(formValue.clothes) interets.push('vetements');
    if(formValue.accessoires) interets.push('accessoires');

    //creer objet final
    const userFinal={
      userName: formValue.userName,
      userFirstName: formValue.userFirstName,
      email: formValue.email,
      pwd: formValue.pwd,
      gender: formValue.gender,
      interets,
      country: formValue.country
    }
    console.log(userFinal);
    
    //appel au service
    this.userService.addUser(userFinal).subscribe({
      next: (res:any) => {
        alert("inscription reussie!");
        this.router.navigate(["/connexion-form"]);
      },
      error : (err) => {
        console.log(err);
        alert("erreur inscription!")
        
      }
    })

    //methode avec LS
    //this.users = JSON.parse(localStorage.getItem('usersList') || '[]');
    //this.users.push(userFinal);
    //localStorage.setItem("usersList", JSON.stringify(this.users));
    //this.inscriptionForm.reset();
    //this.router.navigate(["/connexion-form"]);

  };

}
