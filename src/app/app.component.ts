import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'latestAngularProj';
  token='Akshata@123'
   userData: { id: number; name: string }[] = [];
  isShow=true
count=signal(0)
firstName=signal('Akshata')
lastName=signal('chavan')


fullName=computed(()=>
  this.firstName() + ' ' +this.lastName()
)
constructor(){
  effect(()=>
console.log(this.count()))
}


ngOnInit(){
  localStorage.setItem("token",this.token)
  if(this.isShow){
  this.userData=[{id:1,name:'Akshata'},{id:2,name:"Amit"},{id:3,name:'AArya'}]

  }else{
    this.userData=[]
  }

this.firstName.set('Amit')

}
increment(){
  // this.count.set(100)
  this.count.update(val=>val+1)
  console.log("Count value is",this.count())
}

decrement(){
  this.count.update(val=>val-1)
}


}
