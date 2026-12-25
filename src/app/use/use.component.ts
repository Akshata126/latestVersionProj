import { Component, inject, input, model } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-use',
  standalone: true,
  imports: [],
  templateUrl: './use.component.html',
  styleUrl: './use.component.css'
})
export class UseComponent {
userParentData=input<any>()
employeeData={}
empNewData={}
isShow=false
newName=model<any>()
apiService=inject(ApiService)
ngOnInit(){
console.log(this.userParentData());
this.employeeData={
  id:1,
  name:'Amit',
  company:'XYZ',
  salary:100000
}
// this.showDBData()
}

onShowData(){
this.empNewData={
...this.employeeData,
empDesign:'Worker'
}


console.log("employee new data",this.empNewData);

if(this.empNewData){
  this.isShow=true
}
}

// async showDBData(){
//   try{
// const res=await this.apiService.getDBData("https://jsonplaceholder.typicode.com/users")
// console.log("response",res);

//  return res;
//   }catch(e){
//     console.log(e);
    
//   }

// }
showDBData(){
  const url="https://dummyjson.com/users";
   this.apiService.getDBData(url).subscribe({next:(res)=>{
    console.log("Api data",res);
    
  },error:(err)=>{
    console.log("error occured",err);
    

  }
})
}
}
