import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ChartConfiguration } from 'chart.js';
import { Api } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  selected = new Date()

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive:true,
    plugins:{
      legend:{
        display:false
      },
      title:{
        text: "Analysis of Download Recipe based on Cuisine",
        display:true
      }
    }
  }
  barChartData:ChartConfiguration<'bar'>['data'] ={
    labels:["Italian","Asian","Chinese","indian","Pakistani"],
    datasets:[{
      label:"Count",
      data:[4,5,7,2,3]
    }]
  }

  sideBarOpen:boolean = true
  router = inject(Router)

  api = inject(Api)
  userCount = this.api.getAllUserListAPI()
  recipeCount = this.api.getAllRecipesAPI()
  downloadCount = this.api.getAllDownloadListAPI()
  feedbackCount = this.api.getAllFeedbackListAPI()

  constructor(){
    this.downloadCount?.subscribe((res:any)=>{
      console.log(res);
      let output:any = {}  //{italian:3,moroccan:4,}
      res.forEach((item:any)=>{
        let cuisine = item.cusine
        let curCount = item.count
        if(cuisine in output){
          output[cuisine] +=curCount
        }else{
          output[cuisine] = curCount
        }
      })
      // console.log(output);
      const allCusines = Object.keys(output)
      // console.log(allCusines);
      const allDownloadCount:Array<number> = Object.values(output)
      //  console.log(allDownloadCount);
         this.barChartData ={
          labels:allCusines,
          datasets:[{
            label:"Count",
            data: allDownloadCount
          }]
        }
      
    })
  }

  
  
  toggle(){
    this.sideBarOpen = !this.sideBarOpen
    console.log(this.recipeCount);
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/login')
  }
}
