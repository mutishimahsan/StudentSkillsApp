import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-skill',
  // standalone: false,
  // imports: [ReactiveFormsModule],
  templateUrl: './add-skill.component.html',
  styleUrl: './add-skill.component.css'
})
export class AddSkillComponent {
  skillForm: FormGroup;

  constructor(private authService: AuthService, private fb: FormBuilder, public activeModal: NgbActiveModal) {
    this.skillForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  addSkill() {
    const {name} = this.skillForm.value;

    if(name) {
      this.authService.addSkill({skillName : name}).subscribe(() => {
        this.activeModal.close(); // ✅ Triggers StudentsComponent.loadStudents()
      });
    }
  }
}
