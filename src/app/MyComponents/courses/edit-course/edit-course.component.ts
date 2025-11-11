import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../../Services/auth.service';

@Component({
  selector: 'app-edit-course',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-course.component.html',
  styleUrl: './edit-course.component.css'
})
export class EditCourseComponent {
  @Input() course: any;
  courseForm: FormGroup;

  constructor(private authService: AuthService, private fb: FormBuilder, public activeModal: NgbActiveModal)
  {
    this.courseForm = this.fb.group({
      name: ['', Validators.required],
      instructor: ['', Validators.required],
      duration: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if(this.course)
    {
      this.courseForm.patchValue({
        name: this.course.courseName,
        instructor: this.course.instructor,
        duration: this.course.duration
      })
    }
  }

  editCourse() {
    const {name, instructor, duration} = this.courseForm.value;

    if( name && instructor && duration ) {
      this.authService.updateCourse(this.course.id, {
        courseName: name,
        instructor: instructor,
        duration: duration
      }).subscribe(() => {
        this.activeModal.close();
      })
    }
  }
}
