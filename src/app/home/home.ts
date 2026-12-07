import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { AdminRoutingModule } from '../admin/admin-routing-module';
import { Api } from '../services/api';
import { RouterLink } from '@angular/router';
import { AsyncPipe, SlicePipe } from '@angular/common';

@Component({
  imports: [Header, Footer, AdminRoutingModule,RouterLink,AsyncPipe,SlicePipe],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  api= inject(Api)
  allRecipes = this.api.getAllRecipesAPI()
  allApprovedFeedbacks = this.api.getAllPositiveFeedbackListAPI()
}
