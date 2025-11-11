import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddCourseComponent } from './add-course/add-course.component';
import { EditCourseComponent } from './edit-course/edit-course.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-courses',
  standalone: false,
  // imports: [],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {
  courses: any[] = [];
  totalCount = 0;
  pageNumber = 1;
  pageSize = 10;

  constructor(
    private authService: AuthService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.pageNumber = +params['page'] || 1;
      this.loadCourses();
    });
  }

  loadCourses() {
    this.authService.getCourses(this.pageNumber, this.pageSize).subscribe(response => {
      this.courses = response.data;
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
    this.loadCourses();
  }

  get totalPages(): number[] {
    const pageCount = Math.ceil(this.totalCount / this.pageSize);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  addCourse() {
    const modalRef = this.modalService.open(AddCourseComponent, { centered: true });

    modalRef.result.then(
      () => this.loadCourses(),
      () => { }
    );
  }

  openEditCourse(course: any) {
    const modalRef = this.modalService.open(EditCourseComponent, { centered: true });
    modalRef.componentInstance.course = course;

    modalRef.result.then(
      () => this.loadCourses(),
      () => { }
    );
  }

  deleteCourse(id: number) {
    if (confirm('Are you sure you want to delete this course!')) {
      this.authService.deleteCourse(id).subscribe(() => this.loadCourses());
    }
  }
}
