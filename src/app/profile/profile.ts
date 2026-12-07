import { Component, inject, signal } from '@angular/core';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { AsyncPipe } from '@angular/common';
import { AdminRoutingModule } from '../admin/admin-routing-module';

@Component({
  imports: [Header, Footer, AsyncPipe, AdminRoutingModule],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  api = inject(Api)
  userDownloadList = this.api.getDownloadRecipeAPI()
  username:string =""
  userId:string =""
  imageURL:any =signal("https://cdn-icons-png.flaticon.com/512/1077/1077114.png")

  ngOnInit(){
   if(sessionStorage.getItem("user")){
    const user = JSON.parse(sessionStorage.getItem("user") || "")
    this.username = user.username
    this.userId = user._id
    // get image
    // user.picture &&  this.imageURL.set(`${this.api.server_url}/uploads/${user.picture}`)
    if(user.picture){
        if(user.picture.startsWith('Image-')){
        this.imageURL.set(`${this.api.server_url}/uploads/${user.picture}`)
      }else{
        this.imageURL.set(user.picture)
      }
    }
   }
    
  }

  handleUploadImage(event:Event){
    const input = event.target as HTMLInputElement
    // console.log(input);
    if(input.files && input.files.length>0){
      const uploadFile = input.files[0]
      const reqBody = new FormData()
      reqBody.append("picture",uploadFile)
      this.api.editUserProfileAPI(this.userId,reqBody).subscribe((res:any)=>{
        alert("user Profile Updated Successfully!!!")
        sessionStorage.setItem("user",JSON.stringify(res))
        this.imageURL.set(`${this.api.server_url}/uploads/${res.picture}`)
      })      
      
    }
  }
  
}
