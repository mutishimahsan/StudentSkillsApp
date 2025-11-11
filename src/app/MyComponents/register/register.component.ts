import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  errorMessage: string = '';
  model = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  register() {

    this.authService.register(this.model).subscribe({
      next: () => {
        this.errorMessage = '';
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error("Registration failed:", err);

        if(err.status == 400) {
          this.errorMessage = 'User already exists. Please try another email.';
        } else {
          this.errorMessage = 'Registration failed. Please try again.';
        }
      }
    })
  }
}
