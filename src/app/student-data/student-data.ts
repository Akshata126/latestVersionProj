import { CommonModule, UpperCasePipe } from '@angular/common';
import { Component, inject, OnInit, Pipe } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatInputModule } from '@angular/material/input';
import { from, pipe } from 'rxjs';
import { ReversePipe } from '../reverse-pipe';
@Component({
  imports: [ReactiveFormsModule,MatFormFieldModule, MatInputModule,CommonModule,UpperCasePipe,ReversePipe],
  selector: 'app-student-data',
  styleUrl: './student-data.css',
  templateUrl: './student-data.html',
  standalone:true
})
export class StudentData implements OnInit{
 fb=inject(FormBuilder)

 studentData!:FormGroup
  isStud=true
  studInfo:any
  userName="Akshata"
  isShow=false
 ngOnInit(): void {

     this.userName="Akshata"
  this.studentData=this.fb.group({

    name:['',[Validators.required,this.onlyAlphabets]],
    age:['',[Validators.required]],
    email:['',[Validators.required,Validators.email]],
    idProf:[],
    address:this.fb.group({
      city:['',[Validators.required]],
      state:['',[Validators.required]],
      country:['',[Validators.required]],
      pincode:['',[Validators.required]]
    }),
    skills:new FormArray([])

  })
 this.studentData.get('age')?.valueChanges.subscribe((data:any)=>{
   
      const docType=this.studentData.get('idProf')?.value
    if(data>18){
      docType.setValidators([Validators.required])
    }{
      docType.clearValidators()
    }

    docType.updateValueAndValidity()
 })
 } 

 onlyAlphabets(control:AbstractControl):ValidationErrors | null{
     if(!control.value){
      return null
     }
     const pattern=/^[A-Za-z ]+$/
     if(!pattern.test(control.value)){
      return {onlyAlpha:true}
     }
return null
 }

 get skils():FormArray{
return this.studentData.get('skills') as FormArray
 }

 addSkills(){
  console.log("inside");
  
  this.skils.push(this.fb.control(''))
 }

 removeSkill(index:number){
this.skils.removeAt(index)
 }


}
