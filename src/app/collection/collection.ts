import { Component, inject, signal } from '@angular/core';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Header,Footer,RouterLink],
  selector: 'app-collection',
  styleUrl: './collection.css',
  templateUrl: './collection.html',
})
export class Collection {
  api = inject(Api)
  recipeCollection:any =signal([])

  ngOnInit(){
    this.getuserCollection()
  }

  getuserCollection(){
    this.api.getUserCollectionAPI().subscribe((res:any)=>{
      this.recipeCollection.set(res)
      console.log(this.recipeCollection());     
    })
  }

  removeRecipe(id:string){
    this.api.deleteUserCollectionRecipeAPI(id).subscribe((res:any)=>{
      alert(`${res.name} has been removed from collection!!!`)
      this.getuserCollection()
    })
  }
}
