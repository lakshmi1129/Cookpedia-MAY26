import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RecipeModel } from '../admin/models/recipeModel';

@Injectable({
    providedIn:'root'
})
export class Api {
    server_url:string ="https://cookpedia-server-may26.onrender.com"
    http = inject(HttpClient)

    // http://localhost:3000/recipes: get request by recipes & home , when page loads
    getAllRecipesAPI():Observable<any[]>{
        return this.http.get<any[]>(`${this.server_url}/recipes`)
    }

    // http://localhost:3000/feedbacks: post request by contact , when submit button clicked
    saveFeedbackAPI(reqBody:any){
        return this.http.post(`${this.server_url}/feedbacks`,reqBody)
    }

    // http://localhost:3000/register: post request by register , when register button clicked
    registerAPI(reqBody:any){
        return this.http.post(`${this.server_url}/register`,reqBody)
    }

    // http://localhost:3000/login: post request by login , when login button clicked
    loginAPI(reqBody:any){
        return this.http.post(`${this.server_url}/login`,reqBody)
    }

    // 
    // http://localhost:3000/recipe/:id: get request by view , when view page opens
    viewRecipeAPI(recipeId:string):Observable<any>{
        return this.http.get<any>(`${this.server_url}/recipe/${recipeId}`)
    }

     // http://localhost:3000/related-recipe/6b03d8bc85f2f712546a523d?cuisine=Italian: get request by view , when view page opens
    relatedRecipeAPI(recipeId:string,cuisine:string):Observable<any>{
        return this.http.get<any>(`${this.server_url}/related-recipe/${recipeId}?cuisine=${cuisine}`)
    }

    // user-collection/:id
    userCollectionRecipeAPI(recipeId:string,recipe:any){
        return this.http.post(`${this.server_url}/user-collection/${recipeId}`,recipe)
    }
    // get user-collection
     getUserCollectionAPI(){
        return this.http.get(`${this.server_url}/user-collection`)
    }

     // delete user-collection/:id
    deleteUserCollectionRecipeAPI(recipeId:string){
        return this.http.delete(`${this.server_url}/user-collection/${recipeId}`)
    }

    // download recipe /download/:id'
    downloadRecipeAPI(recipeId:string,recipe:any){ 
        return this.http.post(`${this.server_url}/download/${recipeId}`,recipe)
    }

    // get  /downloads : get request by profile , when page opens
     getDownloadRecipeAPI():Observable<any>{ 
        return this.http.get<any>(`${this.server_url}/downloads`)
    }

    // Update user Profile
     editUserProfileAPI(userId:string,reqBody:any){ 
        return this.http.put(`${this.server_url}/users/${userId}`,reqBody)
    }

     // get  user list- admin : when page opens
     getAllUserListAPI():Observable<any>{ 
        return this.http.get<any>(`${this.server_url}/users`)
    }
    // get  feedbacks list- admin : when page opens
     getAllFeedbackListAPI():Observable<any>{ 
        return this.http.get<any>(`${this.server_url}/feedbacks`)
    }
    // get  download list- admin : when page opens
     getAllDownloadListAPI():Observable<any>{ 
        return this.http.get<any>(`${this.server_url}/downloadList`)
    }

    // update  feedbacks status- admin : click on approve/reject button
     editFeedbackStatusAPI(id:string,reqBody:any){ 
        return this.http.put(`${this.server_url}/feedbacks/${id}`,reqBody)
    }

    // get Approved feedbacks list : when page opens
     getAllPositiveFeedbackListAPI():Observable<any>{ 
        return this.http.get<any>(`${this.server_url}/approve-feedbacks`)
    }

     // add recipe :manage recipe- add button clicked...
     addRecipeAPI(recipe:RecipeModel){ 
        return this.http.post(`${this.server_url}/recipes`,recipe)
    }
    // /recipes/:id- Edit recipe
    editRecipeAPI(recipeId:string,recipe:RecipeModel){ 
        return this.http.put(`${this.server_url}/recipes/${recipeId}`,recipe)
    }

    // /recipes/:id- DELETE recipe
    deleteRecipeAPI(recipeId:string){ 
        return this.http.delete(`${this.server_url}/recipes/${recipeId}`)
    }

}

