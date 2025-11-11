import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillsComponent } from './skills.component';
import { AddSkillComponent } from './add-skill/add-skill.component';
import { EditSkillComponent } from './edit-skill/edit-skill.component';
import { RouterModule, Routes } from '@angular/router';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  {path: '', component: SkillsComponent},
  {path: 'add-skill', component: AddSkillComponent},
  {path: 'edit-skill/:id', component: EditSkillComponent}
]

@NgModule({
  declarations: [
    SkillsComponent,
    AddSkillComponent,
    EditSkillComponent
  ],
  imports: [
    CommonModule,
    NgbModalModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ],
  exports: [SkillsComponent, RouterModule]
})
export class SkillsModule { }
