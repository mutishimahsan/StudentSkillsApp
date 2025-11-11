import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-student',
  // standalone: false,
  // imports: [ReactiveFormsModule],
  templateUrl: './edit-student.component.html',
  styleUrl: './edit-student.component.css'
})
export class EditStudentComponent {
  @Input() student: any;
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

  ngOnInit(): void {
    if (this.student) {
      this.studentForm.patchValue({
        name: this.student.studentName,
        phone: this.student.studentPhone,
        skillId: this.student.skill?.id
      });
    }
  }

  editStudent() {
    const { name, phone, skillId } = this.studentForm.value;

    if (name && phone && skillId) {
      this.authService.updateStudent(this.student.id, {
        studentName: name,
        studentPhone: phone,
        skillId: Number(skillId)
      }).subscribe(() => {
        this.activeModal.close(); // ✅ Closes modal, triggers reload in parent
      });
    }
  }
}
