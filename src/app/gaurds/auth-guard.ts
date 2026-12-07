import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router)
  if(sessionStorage.getItem("user") && sessionStorage.getItem('token')){
    const user = JSON.parse(sessionStorage.getItem('user') || "")
    if(user.role =='user'){   
      return true;
    }else{
      alert("Unauthorized Access!!")
      router.navigateByUrl("/pagenotfound")
      return false;
    }
  }else{
     alert("Unauthorized Access!! Please Login")
      router.navigateByUrl("/login")
      return false;
  }
 
};
