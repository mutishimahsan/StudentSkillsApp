import { Routes } from '@angular/router';
import { LoginComponent } from './MyComponents/login/login.component';
import { RegisterComponent } from './MyComponents/register/register.component';
import { HomeComponent } from './MyComponents/home/home.component';
import { authGuard } from './Services/auth.guard';

export const routes: Routes = [
    { path: '', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent },

    {
        path: 'home',
        component: HomeComponent,
        canActivate: [authGuard],               // Protect the parent route
        canActivateChild: [authGuard],          // Protect child routes too
        children: [
            { path: '', redirectTo: 'students', pathMatch: 'full' },
            {
                path: 'students',
                loadChildren: () =>
                    import('./MyComponents/students/students.module').then(m => m.StudentsModule),
                data: { roles: ['Admin'] }
            },
            {
                path: 'skills',
                loadChildren: () =>
                    import('./MyComponents/skills/skills.module').then(m => m.SkillsModule),
                data: { roles: ['Admin', 'User'] }
            },
            {
                path: 'courses',
                loadChildren: () =>
                    import('./MyComponents/courses/courses.module').then((m) => m.CoursesModule),
                data: { roles: ['Admin', 'User'] }
            }
        ]
    },

    {
        path: 'unauthorized',
        loadComponent: () => import('./MyComponents/unauthorized/unauthorized.component')
            .then(m => m.UnauthorizedComponent)
    }
];