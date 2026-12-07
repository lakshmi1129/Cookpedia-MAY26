import { Component, inject } from '@angular/core';
import { Footer } from '../footer/footer';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  imports: [Footer,ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  registerForm :FormGroup
  fb = inject(FormBuilder)
  api = inject(Api)
  router = inject(Router)

  constructor(){
    this.registerForm = this.fb.group({
      username: ["",[Validators.required, Validators.pattern('[a-zA-Z ]*')]],
      email: ["",[Validators.required, Validators.email]],
      password: ["",[Validators.required, Validators.pattern('[a-zA-Z0-9]*')]],
    })
  }

  submitRegister(){
    if(this.registerForm.valid){
      const username = this.registerForm.value.username
      const email = this.registerForm.value.email
      const password = this.registerForm.value.password
      console.log(username,password,email);
      this.api.registerAPI({username,email,password}).subscribe({
        next:(res:any)=>{
          alert("User Registered Successfully...")
        },
        error:(reason:any)=>{
          console.log(reason);         
          alert(reason.error)
        }
      })
      this.router.navigateByUrl('/login') 
       this.registerForm.reset()   
    }else{
      alert("invalid Form!!!")
    }
  }

}
