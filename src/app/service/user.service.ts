import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserResponse, CreateUserRequest, UpdateUserRequest, PageResponse } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_URL = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  /**
   * Get paginated list of users
   * @param page Page number (default: 0)
   * @param size Page size (default: 10)
   * @param sort Sort criteria (e.g., 'username,asc')
   */
  getUsers(page: number = 0, size: number = 10, sort?: string): Observable<PageResponse<UserResponse>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    if (sort) {
      params = params.set('sort', sort);
    }

    return this.http.get<PageResponse<UserResponse>>(this.API_URL, { params });
  }

  /**
   * Get user by ID
   * @param id User ID
   */
  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.API_URL}/${id}`);
  }

  /**
   * Create new user
   * @param request User creation request
   */
  createUser(request: CreateUserRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.API_URL, request);
  }

  /**
   * Update existing user
   * @param id User ID
   * @param request User update request
   */
  updateUser(id: number, request: UpdateUserRequest): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.API_URL}/${id}`, request);
  }

  /**
   * Delete user
   * @param id User ID
   */
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
