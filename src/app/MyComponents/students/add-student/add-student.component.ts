import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../../Services/auth.service';

@Component({
  selector: 'app-add-student',
  // standalone: false,
  // imports: [ReactiveFormsModule],
  templateUrl: './add-student.component.html',
  styleUrl: './add-student.component.css'
})
export class AddStudentComponent {
  studentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    public activeModal: NgbActiveModal
  ) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      skillId: ['', Validators.required]
    });
  }

  

  addStudent() {
    const { name, phone, skillId } = this.studentForm.value;

    if (name && phone && skillId) {
      this.authService.addStudent({
        studentName: name,
        studentPhone: phone,
        skillId: Number(skillId)
      }).subscribe(() => {
        this.activeModal.close(); // ✅ Triggers StudentsComponent.loadStudents()
      });
      
    }
  }
}
