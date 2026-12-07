import { Component, inject, signal } from '@angular/core';
import { RecipeModel } from '../models/recipeModel';
import { Api } from '../../services/api';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  styleUrl: './manage-recipe.css',
  templateUrl: './manage-recipe.html',
})
export class ManageRecipe {

  router = inject(Router)
  route = inject(ActivatedRoute)
  recipeId = this.route.snapshot.params['id']

  api = inject(Api)
  recipeDetails = signal<RecipeModel>({})
  instructionArray:any =[]
  ingredientArray:any =[]
  mealArray:any =[]

  ngOnInit(){
    if(this.recipeId){
      this.api.viewRecipeAPI(this.recipeId).subscribe((res:any)=>{
        this.recipeDetails.set(res)
        this.ingredientArray = this.recipeDetails().ingredients
        this.instructionArray = this.recipeDetails().instructions
        this.mealArray = this.recipeDetails().mealType
      })
    }    
  }

  addIngredient(ingredientsInput:HTMLTextAreaElement){
    if(ingredientsInput.value){
      this.ingredientArray.push(ingredientsInput.value)
      ingredientsInput.value=""
    }
  }
    addInstructions(instructionInput:HTMLTextAreaElement){
    if(instructionInput.value){
      this.instructionArray.push(instructionInput.value)
      instructionInput.value=""
    }
  }

  addMeal(mealInput:HTMLTextAreaElement){
    if(mealInput.value){
      this.mealArray.push(mealInput.value)
      mealInput.value=""
    }
  }

  removeIngredients(value:string){
    this.ingredientArray = this.ingredientArray.filter((item:string)=>item!=value)
  }

  removeInstructions(value:string){
    this.instructionArray = this.instructionArray.filter((item:string)=>item!=value)
  }

  removeMeal(value:string){
    this.mealArray = this.mealArray.filter((item:string)=>item!=value)
  }

  addRecipe(){
    this.recipeDetails().ingredients = this.ingredientArray
    this.recipeDetails().instructions = this.instructionArray
    this.recipeDetails().mealType = this.mealArray
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = this.recipeDetails()
    if(name && ingredients!.length>0 && instructions!.length>0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length>0 ){
      this.api.addRecipeAPI(this.recipeDetails()).subscribe({
        next:(res:any)=>{
          alert("Recipe Added Successfully!!!")
          this.recipeDetails.set({})
          this.instructionArray=[]
          this.ingredientArray=[]
          this.mealArray=[]
          this.router.navigateByUrl('/admin/recipesList')
        }, error:(reason:any)=>{
          alert(reason.error)
        }
      })
    }else{
      alert("Please fill the form Completly!!!")
    }


  }

   editRecipe(){
    this.recipeDetails().ingredients = this.ingredientArray
    this.recipeDetails().instructions = this.instructionArray
    this.recipeDetails().mealType = this.mealArray
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = this.recipeDetails()
    if(name && ingredients!.length>0 && instructions!.length>0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length>0 ){
      this.api.editRecipeAPI(this.recipeId,this.recipeDetails()).subscribe((res:any)=>{
        alert("Recipe Updated Successfully!!!")
        this.router.navigateByUrl('/admin/recipesList')
      })
    }else{
      alert("Please fill the form Completly!!!")
    }


  }

  




}
