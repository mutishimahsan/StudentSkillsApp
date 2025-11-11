import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddSkillComponent } from './add-skill/add-skill.component';
import { EditSkillComponent } from './edit-skill/edit-skill.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-skills',
  // standalone: false,
  // imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  skills: any[] = [];
  currentPage = 1;
  pageSize = 10;
  totalItems = 0;

  constructor(
    private authService: AuthService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.currentPage = +params['page'] || 1;
      this.loadSkills();
    });
  }

  loadSkills() {
    this.authService.getSkills(this.currentPage, this.pageSize).subscribe(res => {
      this.skills = res.data;
      this.totalItems = res.totalCount;
    });
  }

  goToPage(page: number) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge'
    });
  }

  get totalPages(): number[] {
    const pageCount = Math.ceil(this.totalItems / this.pageSize);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  openAddSkill() {
    const modalRef = this.modalService.open(AddSkillComponent, { centered: true });

    modalRef.result.then(
      () => this.loadSkills(),
      () => { }
    );
  }

  openEditSkill(skill: any) {
    const modalRef = this.modalService.open(EditSkillComponent, { centered: true });
    modalRef.componentInstance.skill = skill;

    modalRef.result.then(
      () => this.loadSkills(),
      () => { }
    );
  }

  deleteSkill(id: number) {
    if (confirm('Are you sure you want to delete this skill?')) {
      this.authService.deleteSkill(id).subscribe(() => this.loadSkills());
    }
  }
}
