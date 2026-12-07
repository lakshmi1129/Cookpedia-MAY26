import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-feedback-list',
  standalone: false,
  styleUrl: './feedback-list.css',
  templateUrl: './feedback-list.html',
})
export class FeedbackList {
   api = inject(Api)
   allFeedbacks:any = signal([])

   ngOnInit(){
    this.getAllFeedbacks()
   }

   getAllFeedbacks(){
    this.api.getAllFeedbackListAPI().subscribe((res:any)=>{
      this.allFeedbacks.set(res)
    })
   }

   updateFeedback(id:string,status:string){
    this.api.editFeedbackStatusAPI(id,{status}).subscribe((res:any)=>{
      this.getAllFeedbacks()
    })
   }
}
