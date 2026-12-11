import { HttpClient } from '@angular/common/http';
import { inject, Injectable, } from '@angular/core';
import { User } from '../interfaces/user';
 
@Injectable({
    providedIn: 'root'
})
export class UserService {
    //destination, adresse
    userURL:string = "http://localhost:3000/users";
 
//livreur    
    private httpClient = inject(HttpClient);
 
//récupération liste users depuis backend
 
    getAllUsers(){
        return this.httpClient.get<User[]>(this.userURL);
    }
 
// création utilisateur vers backend    
 
    addUser(usrObj:any){
        return this.httpClient.post(this.userURL, usrObj);
    }
 
//récupérer un Utilisateur donné par son ID
    getUserById(id:string){
        return this.httpClient.get(this.userURL + "/" + id )
        // return this.httpClient.get(`${this.userURL}/${id}`)             =>  (écriture alternative)
    }
 
// supprimmer utilisateur
    deleteUser(id:string){
        return this.httpClient.delete(this.userURL + "/" + id )
    }
 
    //modifier user
 updateUser(usrObj:any){
     return this.httpClient.put(this.userURL + "/" + usrObj.id, usrObj);
 }

 //connecter user avec data base et BE ds vrai appli
//  connexion(connexionData: {email:string, pwd:string}){
//     return this.httpClient.post(this.userURL + "/login", connexionData);
//  }

 //pour faire le test avce json server
connexion(connexionData: {email:string, pwd:string}){
    return this.httpClient.get(this.userURL, {
        params: {
            email: connexionData.email,
            pwd: connexionData.pwd
        }
    });
};

// Modification utilisateur
 //   updateUser(usrObj:User){
 //       return this.httpClient.put(this.userURL + "/" + usrObj._id, usrObj )
  //  }    
}
 
