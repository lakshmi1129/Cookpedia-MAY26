import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {
  api = inject(Api)
  allRecipes:any = signal([])

  ngOnInit(){
    this.getAlRecipes()
  }

  getAlRecipes(){
    this.api.getAllRecipesAPI().subscribe((res:any)=>{
      this.allRecipes.set(res)
       console.log(this.allRecipes());
    })
  }

   removeRecipe(id:string){
    if(confirm("Are You Sure , to delete the Recipe?")){
      this.api.deleteRecipeAPI(id).subscribe((res:any)=>{
        alert("Recipe Removed Successfully!!!")
        this.getAlRecipes()
      })
    }
  }
}
