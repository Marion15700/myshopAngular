import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users-table',
  imports: [FormsModule],
  templateUrl: './users-table.html',
  styleUrl: './users-table.css',
})

export class UsersTable {

  //constructor(private router: Router){}
  private router = inject(Router); //pour nouvelles version d'angular
  private userService = inject(UserService);

 


isConnected:boolean=true;

//declarer un tableau ds ts
usersTab:any[]=[];
editID: string | null=null;

ngOnInit(){
  this.loadUsers();
  
}

loadUsers(){
  this.userService.getAllUsers().subscribe({
    next: (res:any) =>{
      console.log(res);
      
      this.usersTab = res;
    },
    error: (err) => {
      console.log(err);
      alert("erreur de recuperation de la liste des users");
      
    }
  })
}

save(usrObj:any){
  this.userService.updateUser(usrObj).subscribe({
    next: (res:any) => {
      alert("user modifi"!);
      this.editID = null;
    },
    error: (err) =>{
      console.log(err);
      alert("erreur modification user");
    }
  })
}

goToEdit(id:any){
  this.router.navigate(["/editUsers", id])
}

deleteuser(id: any) {
    this.userService.deleteUser(id).subscribe({
      next: (res: any) => {
        //pour mettre a jours le tableau après suppression: loadProducts()
        this.loadUsers();
        alert("produit supprimé avec succès!")
      },
      error: (err) => {
        console.log(err);
        alert("erreur lors de la suppression du produit!")
    }
  })
}


 
}
