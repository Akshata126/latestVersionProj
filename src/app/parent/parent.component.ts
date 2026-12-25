import { Component, model, signal ,inject} from '@angular/core';
import { UseComponent } from '../use/use.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [UseComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  router=inject(Router)
user={
  id:1,
  name:'Akshata',
  city:'satara'
}

name=signal("Amit")

gotoNext(){
    this.router.navigate(['/student', 101]);
}

}
