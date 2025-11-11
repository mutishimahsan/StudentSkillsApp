import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentsComponent } from './students.component';
import { AddStudentComponent } from './add-student/add-student.component';
import { EditStudentComponent } from './edit-student/edit-student.component';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  {path: '', component: StudentsComponent},
  {path: 'add-student', component:AddStudentComponent},
  {path: 'edit-student/:id', component: EditStudentComponent}
]

@NgModule({
  declarations: [
    StudentsComponent,
    AddStudentComponent,
    EditStudentComponent
  ],
  imports: [
    CommonModule,
    NgbModalModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ],
  exports: [StudentsComponent, RouterModule]
})
export class StudentsModule { }
