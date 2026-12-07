import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Api } from '../services/api';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  imports: [AsyncPipe, JsonPipe, Header, Footer, RouterLink],
  selector: 'app-view',
  styleUrl: './view.css',
  templateUrl: './view.html',
})
export class View {
  route = inject(ActivatedRoute)
  recipeId = this.route.snapshot.params['id']
  api= inject(Api)
  recipe = this.api.viewRecipeAPI(this.recipeId)
  relatedRecipes :any =signal([])
  router = inject(Router)

  ngOnInit(){
    this.recipe.subscribe((res:any)=>{
      this.getAllRelatedRecipes(this.recipeId,res.cuisine)
    })
  }

  getAllRelatedRecipes(id:string,cuisine:string){
    this.api.relatedRecipeAPI(id,cuisine).subscribe((res:any)=>{
      this.relatedRecipes.set(res)
      console.log(this.relatedRecipes());
      
    })
  }

  viewRelatedRecipe(id:string,cuisine:string){
    this.recipe = this.api.viewRecipeAPI(id)
    this.getAllRelatedRecipes(id,cuisine)
    // move the view recipe page
    this.router.navigateByUrl(`/recipes/${id}`)
  }

  saveRecipe(){
    this.recipe.subscribe((res:any)=>{
      console.log(res);
      this.addToCollection(res._id,res.name,res.image)
    })
  }

  addToCollection(id:string,name:string,image:string){
    this.api.userCollectionRecipeAPI(id,{name,image}).subscribe({
      next:(res:any)=>{
        alert(`${res.name} has successfully added to your collection`)
      },
      error:(err:any)=>{
        alert(err.error)
      }
    })
  }

  downloadRecipe (){
    this.recipe.subscribe((res:any)=>{
      this.addToDownloadList(res._id,res)
    })
  }


  addToDownloadList(id:string,recipe:any){
    this.api.downloadRecipeAPI(id,{name:recipe.name ,image:recipe.image, cusine:recipe.cuisine}).subscribe(
      (res:any)=>{
      console.log(res);
      // generate pdf
      alert("Recipe Downloaded Successfully!!")
      this.generatePDF(recipe)
    }
  )
  }

  generatePDF(recipe:any){
    let pdf =  new jsPDF()
    let titleRow = [["Name","Cuisine","Ingredients","Instructions","Calories","Servings"]]
    let bodyRow = [[recipe.name,recipe.cuisine,recipe.ingredients,recipe.instructions,recipe.caloriesPerServing,recipe.servings]]
    autoTable(pdf,{head:titleRow, body:bodyRow})
    pdf.save(`${recipe.name}.pdf`)
  }
  

  
  

}
