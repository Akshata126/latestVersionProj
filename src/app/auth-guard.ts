import { CanActivateFn, Router } from '@angular/router';
import { ApiService } from './api.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const authservice=inject(ApiService)
  const router=inject(Router)
  const userLog=authservice.userLogging()
  if(userLog){
 return true;
  }else{
    return false
  }
 
};
