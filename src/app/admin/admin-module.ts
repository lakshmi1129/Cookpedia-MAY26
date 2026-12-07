import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { UserList } from './user-list/user-list';
import { RecipeList } from './recipe-list/recipe-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { AdminHeader } from './admin-header/admin-header';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';
import { DownloadList } from './download-list/download-list';
import { FormsModule } from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { BaseChartDirective } from 'ng2-charts';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { A11yModule } from '@angular/cdk/a11y';

@NgModule({
  declarations: [
    Dashboard,
    UserList,
    RecipeList,
    FeedbackList,
    ManageRecipe,
    AdminHeader,
    AdminSidebar,
    DownloadList,
  ],
  imports: [CommonModule, AdminRoutingModule, FormsModule, MatCardModule, MatDatepickerModule, BaseChartDirective, A11yModule],
  providers: [provideNativeDateAdapter(),provideCharts(withDefaultRegisterables())],
})
export class AdminModule {}
