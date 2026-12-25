import { Component,inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, NgForm, Validators ,FormArray} from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
@Component({
  selector: 'app-student',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent implements OnInit {
  fb=inject(FormBuilder)
  route=inject(ActivatedRoute)
studentData:any
  ngOnInit(){


let id=this.route.snapshot.paramMap.get('id')
console.log(id);

this.studentData=this.fb.group({
  fname:['',Validators.required],
  lname:['',Validators.required],
  age:['',Validators.required],
  mobNo:['',Validators.required],
  email:['',Validators.required],
  company:['',Validators.required],
  skills:this.fb.array([this.fb.control('')])

}


)

this.studentData.valueChanges.pipe( debounceTime(900),
  distinctUntilChanged()).subscribe((data:any)=>{
  
console.log("Form data changed",data);

})


  }

onSubmit(){
 
  console.log("On Submit data", this.studentData.value);
  
}

get skills():FormArray{
return this.studentData.get('skills') as FormArray;
}
addSkill(){
  this.skills.push(this.fb.control(''))
}

}
