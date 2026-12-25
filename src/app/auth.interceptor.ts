import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token=localStorage.getItem("token")

 const cloneReq=req.clone({
  setHeaders:{
    Authorisation:`Bearer${token}`
  },
   setParams:{
    "Name":"Akshata"
   }
 })
  let url=["http://localhost:4200/studData"]
  console.log("url",url.includes(req.url))
  if(url.includes(req.url)){
    return next(req);
  }
  return next(cloneReq).pipe(
    catchError((error:HttpErrorResponse)=>{
      if(error.status===401){
        console.log("Unauthorised access")
      } else if (error.status === 403) {
        console.error("Access forbidden!");
      } else if (error.status === 500) {
        console.error("Server error. Please try again later.");
      } else {
        console.error("An unexpected error occurred:", error.message);
      }

      return throwError(() => error);
    })
  )

};
