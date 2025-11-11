import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  model = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    const token = localStorage.getItem('Bearer');
    if (token) {
      this.router.navigate(['/home']);
    }
  }

  login() {
    this.authService.login(this.model).subscribe({
      next: (res: any) => {
        debugger
        localStorage.setItem('token', res.token);
        localStorage.setItem('roles', JSON.stringify(res.roles));
        const roles = res.roles;
        if (roles.includes('Admin')) {
          this.router.navigate(['/home']);
        } else if (roles.includes('User')) {
          this.router.navigate(['/home/skills'])
        } else {
          this.router.navigate(['/unauthorized']);
        }
      },
      error: () => {
        alert('Login failed.');
      }
    });
  }
}
