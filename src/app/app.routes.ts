import { Routes } from '@angular/router';
import { UseComponent } from './use/use.component';
import { ParentComponent } from './parent/parent.component';
import { StudentComponent } from './student/student.component';
import { StudentData } from './student-data/student-data';
import { authGuard } from './auth-guard';
import { SearchInput } from './search-input/search-input';

export const routes: Routes = [
    {path:'user/:id',component:UseComponent},
    {path:'parent',component:ParentComponent,canActivate:[authGuard]},
    {path:'student/:id',component:StudentComponent},
    {path:'studData',component:StudentData},
    {path:'searchInput',component:SearchInput}
    
];
