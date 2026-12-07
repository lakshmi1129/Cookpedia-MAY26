import { Component } from '@angular/core';
import { AdminRoutingModule } from '../admin/admin-routing-module';

@Component({
  imports: [AdminRoutingModule],
  selector: 'app-pnf',
  styleUrl: './pnf.css',
  templateUrl: './pnf.html',
})
export class Pnf {
  role:string = "user"

  ngOnInit(){
    if(sessionStorage.getItem("user")){
      const user = JSON.parse(sessionStorage.getItem('user') ||"")
      this.role = user.role
    }
  }
}
