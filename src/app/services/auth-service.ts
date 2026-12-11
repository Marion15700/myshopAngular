import { Injectable, signal } from '@angular/core';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  //signal detecte un changement et notifie angular
  connectedUser = signal<any>(
    JSON.parse(localStorage.getItem('connectedUser') || 'null')
  );

  //connexion
  loginAuth(user:any){
    localStorage.setItem('connectedUser', JSON.stringify(user));

    //actualiser le signal
    this.connectedUser.set(user);
  }

  //deconnexion
  logoutAuth(){
    localStorage.removeItem('connectedUser');
    this.connectedUser.set('null');
  }
}
