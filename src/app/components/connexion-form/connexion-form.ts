import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-connexion-form',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion-form.html',
  styleUrl: './connexion-form.css',
})

export class ConnexionForm {
private formBuilder = inject(FormBuilder);
private router = inject(Router);
private userService = inject(UserService);
private authService = inject(AuthService);

connexionForm!:FormGroup;
errorMsg:string='';


ngOnInit(){
  this.connexionForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    pwd: ['', Validators.required]
  })
}

//methode avce appel au service
connexion(){
  const connexionFormValue = this.connexionForm.value;
  console.log(connexionFormValue);

  this.userService.connexion(connexionFormValue).subscribe({
    next: (res:any) =>{
      console.log("resultat json server:", res);
      
      let userConnected = res[0];
      console.log(userConnected, res.length);
      
      if (res.length>0) {

        this.authService.loginAuth(userConnected);

        if(userConnected.role === "admin"){
          this.router.navigate(["/admin"]);
        }else{
          this.router.navigate(['']);
        }
      }else{
        this.errorMsg = "email ou mot de pass incorrect";
      };

    },
    error: (err) =>{
      console.log(err);
      alert("erreur connexion");
      
    }
  })

}


//METHODE AVEC LOCAL STORAGE
// connexion(){
//   const connexionFormValue = this.connexionForm.value;
//   console.log(connexionFormValue);
  
//   // Récupération de la liste d'utilisateurs
//   const users = JSON.parse(localStorage.getItem('usersList') || "[]");
//   console.log(users);

//   let user = users.find((elt:any)=>
//     elt.email === connexionFormValue.email && elt.pwd === connexionFormValue.pwd
//   );
//   console.log(user);
  
//   if (user) {
//     localStorage.setItem('connectedUser', JSON.stringify(user));
//     this.router.navigate(['']);
//   } else {
//     this.errorMsg = "Email ou Mot de passe incorrect";
//   }
  
// }

}
