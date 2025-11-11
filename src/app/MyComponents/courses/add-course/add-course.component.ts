import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-course',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-course.component.html',
  styleUrl: './add-course.component.css'
})
export class AddCourseComponent {
  courseForm: FormGroup;

  constructor(private authService: AuthService, private fb: FormBuilder, public activeModal: NgbActiveModal)
  {
    this.courseForm = this.fb.group({
      name: ['', Validators.required],
      instructor: ['', Validators.required],
      duration: ['', Validators.required]
    });
  }

  addCourse() {
    const { name, instructor, duration} = this.courseForm.value;

    if( name && instructor && duration) {
      this.authService.addCourse({
        courseName: name,
        instructor: instructor,
        duration: duration
      }).subscribe(() => {
        this.activeModal.close();
      })
    }
  }
}
