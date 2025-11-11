import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of, tap, throwError } from 'rxjs';
import { Pagination } from '../models/pagination.model';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7103';
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('token');
    this.setLoginState(!!token); //If token exists, set as logged in
  }

  setLoginState(loggedIn: boolean) {
    this.isLoggedInSubject.next(loggedIn);
  }

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  getRoles(): string[] {
    const rolesString = localStorage.getItem('roles');
    try {
      return rolesString ? JSON.parse(rolesString) : [];
    } catch {
      return [];
    }
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  isAdmin(): boolean {
    return this.hasRole('Admin');
  }

  isUser(): boolean {
    return this.hasRole('User');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  clearAuthData() {
    localStorage.removeItem('token');
    localStorage.removeItem('roles');
    this.setLoginState(false);
  }

  isTokenExpired(): boolean {
    // Implement token expiration check if your tokens have expiry
    return false; // Placeholder
  }

  login(credentials: { email: string; password: string }) {
    return this.http.post(`${this.apiUrl}/api/StudentSkills/login`, credentials, {
      withCredentials: true
    }).pipe(
      tap((res: any) => {
        if (!res?.token) {
          throw new Error('No token received in login response');
        }
        console.log("Login Response", res)
        localStorage.setItem('token', res.token);
        if (res.roles) {
          localStorage.setItem('roles', JSON.stringify(res.roles));
        }
        this.setLoginState(true)
      })     // Mark as logged in
    );
  }

  register(user: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/StudentSkills/register`, user, {
      withCredentials: true
    });
  }

  getStudents(pageNumber: number, pageSize: number): Observable<Pagination<Student>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<Pagination<Student>>(`${this.apiUrl}/api/StudentSkills/Students`, { params, withCredentials: true }
    );
  }

  addStudent(student: any): Observable<any> {


    return this.http.post(`${this.apiUrl}/api/StudentSkills/add-student`, student, { withCredentials: true });
  }

  updateStudent(id: number, student: any): Observable<any> {

    return this.http.put(`${this.apiUrl}/api/StudentSkills/update-student/${id}`, student, { withCredentials: true });
  }

  deleteStudent(id: number): Observable<any> {

    return this.http.delete(`${this.apiUrl}/api/StudentSkills/delete-student/${id}`, { withCredentials: true });
  }

  logout(): Observable<any> {
    const token = this.getToken();
    if (!token) return of(null); // If no token, nothing to do

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(`${this.apiUrl}/logout`, {}, { headers, withCredentials: true }).pipe(
      tap(() => {
        this.clearAuthData(); // Use centralized clear method
      }),
      catchError(err => {
        this.clearAuthData(); // Clear even if logout API fails
        return throwError(err);
      })
    );
  }

  getSkills(pageNumber: number, pageSize: number): Observable<Pagination<any>> {

    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<Pagination<any>>(`${this.apiUrl}/api/StudentSkills/Skills`, {
      params,
      withCredentials: true
    });
  }

  addSkill(skill: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/StudentSkills/add-skill`, skill, { withCredentials: true });
  }

  updateSkill(id: number, skill: any): Observable<any> {

    return this.http.put(`${this.apiUrl}/api/StudentSkills/update-skill/${id}`, skill, { withCredentials: true });
  }

  deleteSkill(id: number): Observable<any> {

    return this.http.delete(`${this.apiUrl}/api/StudentSkills/delete-skill/${id}`, { withCredentials: true });
  }

  getCourses(pageNumber: number, pageSize: number): Observable<Pagination<any>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<Pagination<any>>(`${this.apiUrl}/api/StudentSkills/Courses`, {
      params,
      withCredentials: true
    });
  }

  addCourse(course: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/StudentSkills/add-course`, course, { withCredentials: true });
  }

  updateCourse(id: number, course: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/StudentSkills/update-course/${id}`, course, { withCredentials: true });
  }

  deleteCourse(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/api/StudentSkills/delete-course/${id}`, { withCredentials: true });
  }
}
