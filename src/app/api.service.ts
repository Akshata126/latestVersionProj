import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
   http=inject(HttpClient)
     isUserLogging=false

  // getDBData(url:any):Promise<any>{
  //   return new Promise((resolve,reject)=>{
  //    this.http.get(url).subscribe({next:(data)=>{
  //     console.log("Api data",data);
      
  //     resolve(data)

  //    },error:(err)=>{
  //     reject(err);
      
  //    }
  
    
  //    })
  // })
  // }
     
   getDBData(url:string){
      return this.http.get(url)
    }

    userLogging():boolean{
    return this.isUserLogging = true;
     
    }
}
