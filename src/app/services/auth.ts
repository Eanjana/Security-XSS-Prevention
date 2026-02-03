import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  //setting login state to false initially
  isLoggedIn = signal<boolean>(false);
  
  //login
  login(){
    localStorage.setItem('token', 'dummy-jwt-token');
    this.isLoggedIn.set(true);
  }

  //logout
  logout(){
    localStorage.removeItem('token');
    this.isLoggedIn.set(false);
  }
}
