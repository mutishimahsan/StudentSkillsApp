import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddStudentComponent } from './add-student/add-student.component';
import { EditStudentComponent } from './edit-student/edit-student.component';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
  students: any[] = [];
  totalCount = 0;
  pageNumber = 1;
  pageSize = 10;

  constructor(
    public authService: AuthService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.pageNumber = +params['page'] || 1;
      this.loadStudents();
    });
  }

  loadStudents() {
    this.authService.getStudents(this.pageNumber, this.pageSize).subscribe(response => {
      this.students = response.data;
      this.totalCount = response.totalCount;
    });
  }

  onPageChange(newPage: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: newPage},
      queryParamsHandling: 'merge',
    });
    this.pageNumber = newPage;
    this.loadStudents();
  }

  get totalPages(): number[] {
    const pageCount = Math.ceil(this.totalCount / this.pageSize);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  openAddStudent() {
    const modalRef = this.modalService.open(AddStudentComponent, { centered: true });

    modalRef.result.then(
      () => this.loadStudents(), // <-- this reloads student list when modal is closed
      () => { } // do nothing on dismiss
    );

  }

  openEditStudent(student: any) {
    const modalRef = this.modalService.open(EditStudentComponent, { centered: true });
    modalRef.componentInstance.student = student; // 👈 Pass student to modal

    modalRef.result.then(
      () => this.loadStudents(), // reload list on success
      () => { } // do nothing on dismiss
    );

  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.authService.deleteStudent(id).subscribe(() => this.loadStudents());
    }
  }
}
