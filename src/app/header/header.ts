import { Component, inject } from '@angular/core';
import { AdminRoutingModule } from '../admin/admin-routing-module';
import { Router } from '@angular/router';

@Component({
  imports: [AdminRoutingModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  isUserLogin:boolean =false
  loginUserName:string =""
  router = inject(Router)

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem('user')){
      this.isUserLogin = true
      const user = JSON.parse(sessionStorage.getItem('user') || "")
      this.loginUserName = user.username
    }
  }

  logout(){
    sessionStorage.clear()
    this.isUserLogin = false
    this.loginUserName =""
    this.router.navigateByUrl("/")
  }

}
