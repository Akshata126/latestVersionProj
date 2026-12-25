import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { FormBuilder, FormGroup, ReactiveFormsModule,FormArray } from '@angular/forms';
import { debounceTime, distinctUntilChanged ,switchMap} from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule,CommonModule],
  selector: 'app-search-input',
  styleUrl: './search-input.css',
  templateUrl: './search-input.html',
  standalone:true
})
export class SearchInput implements OnInit{
  dbData=inject(ApiService)
  fb=inject(FormBuilder)
  searchForm!:FormGroup
    showVal=''
     isStud=true
  studInfo:any
ngOnInit(): void {
  // this.getUserData()

this.studInfo=new Promise((resolve,reject)=>{
    if(this.isStud){
 resolve('Student Data')
    }{
      reject('No Student Data')
    }
   
  })
  this.searchForm=this.fb.group({
    searchTerm:[''],
    skills:new FormArray([])
  })


}

getUserData(){
  //  this.dbData.getDBData(`https://typicode.com ${}`).subscribe((data:any)=>{
  //   console.log("User data",data);
  //  })

   this.searchForm.get('searchTerm')?.valueChanges.pipe(
    debounceTime(500),
   distinctUntilChanged()).subscribe((data:any)=>{
    console.log("User data",data);
    this.showVal=data
   })

}


get skills():FormArray{
  return this.searchForm.get('skills')as FormArray
}

addSkills(){
  this.skills.push(this.fb.control(''))
}

removeSkill(index:number){
  this.skills.removeAt(index)
}
 showInfor(){

  this.studInfo.then((data: any)=>{
    console.log('Data---',data)

  }).catch((err: any)=>{
    console.log('Error---',err)
  })
 }
}