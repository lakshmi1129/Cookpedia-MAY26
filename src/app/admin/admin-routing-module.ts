import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { RecipeList } from './recipe-list/recipe-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { UserList } from './user-list/user-list';
import { DownloadList } from './download-list/download-list';
import { FeedbackList } from './feedback-list/feedback-list';

const routes: Routes = [
      // http://localhost:4200/admin
      {
          path:"", component:Dashboard, title:"Admin-Dashboard"
      },
      // http://localhost:4200/admin/recipes
      {
          path:"recipesList", component:RecipeList, title:"Admin-Recipes"
      },
      // http://localhost:4200/admin/recipes/add
      {
          path:"recipes/add", component:ManageRecipe, title:"Admin- Add Recipes"
      },
      // http://localhost:4200/admin/recipes/id
      {
          path:"recipes/:id", component:ManageRecipe, title:"Admin-Update Recipe"
      },
      // http://localhost:4200/admin/users
      {
          path:"users", component:UserList, title:"Admin-Users"
      },
      // http://localhost:4200/admin/downloads
      {
          path:"downloads", component:DownloadList, title:"Admin-Downloads"
      },
      // http://localhost:4200/admin/feedbacks
      {
          path:"feedbacks", component:FeedbackList, title:"Admin-All Feedbacks"
      },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
