import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-skill',
  // standalone: false,
  // imports: [ReactiveFormsModule],
  templateUrl: './edit-skill.component.html',
  styleUrl: './edit-skill.component.css'
})
export class EditSkillComponent {
  @Input() skill: any;
  skillForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, public activeModal: NgbActiveModal)
  {
    this.skillForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if(this.skill) {
      this.skillForm.patchValue({
        name: this.skill.skillName
      });
    }
  }

  editSkill() {
    const {name} = this.skillForm.value;

    if( name ) {
      this.authService.updateSkill(this.skill.id, {
        skillName: name
      }).subscribe(() => {
        this.activeModal.close();
      })
    }
  }
}
