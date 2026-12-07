import { Component } from '@angular/core';
import { AdminRoutingModule } from '../admin/admin-routing-module';
import { RouterLink } from '@angular/router';

@Component({
  imports: [AdminRoutingModule, RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {}
