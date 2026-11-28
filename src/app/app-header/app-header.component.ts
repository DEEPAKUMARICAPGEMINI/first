import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service.service';
import { EmailValidator } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink,NgIf],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css'
})
export class AppHeaderComponent {
isLoggedIn: boolean=false;
sessionStorage:any=window.sessionStorage;
constructor(private router:Router, public authService : AuthService){}
logout(){
  // this.sessionStorage.removeItem('isLoggedIn');
  this.authService.token="";
  this.authService.emailId="";
  this.authService.roleName="";
  this.router.navigate(['/home']);

}
}
