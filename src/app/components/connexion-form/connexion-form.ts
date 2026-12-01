import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-connexion-form',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion-form.html',
  styleUrl: './connexion-form.css',
})

export class ConnexionForm {
private formBuilder = inject(FormBuilder);
private router = inject(Router);

connexionForm!:FormGroup;
errorMsg:string='';


ngOnInit(){
  this.connexionForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    pwd: ['', Validators.required]
  })
}

connexion(){
  const connexionFormValue = this.connexionForm.value;
  console.log(connexionFormValue);
  
  // Récupération de la liste d'utilisateurs
  const users = JSON.parse(localStorage.getItem('usersList') || "[]");
  console.log(users);

  let user = users.find((elt:any)=>
    elt.email === connexionFormValue.email && elt.pwd === connexionFormValue.pwd
  );
  console.log(user);
  
  if (user) {
    localStorage.setItem('connectedUser', JSON.stringify(user));
    this.router.navigate(['']);
  } else {
    this.errorMsg = "Email ou Mot de passe incorrect";
  }
  
}

}
