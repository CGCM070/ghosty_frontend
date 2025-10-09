import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../service/auth.service';
import { UserService } from '../../../../service/user.service';
import { User, UserResponse, CreateUserRequest, UpdateUserRequest } from '../../../../models';
import { SearchActionsBarComponent } from './search-actions-bar/search-actions-bar.component';
import { PaginationComponent } from './pagination/pagination.component';
import { CreateUserFormComponent } from './create-user-form/create-user-form.component';
import { EditUserFormComponent } from './edit-user-form/edit-user-form.component';
import { DeleteUserModalComponent } from './delete-user-modal/delete-user-modal.component';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SearchActionsBarComponent,
    PaginationComponent,
    CreateUserFormComponent,
    EditUserFormComponent,
    DeleteUserModalComponent
  ],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  currentUser: User | null = null;
  users: UserResponse[] = [];
  filteredUsers: UserResponse[] = [];
  searchTerm: string = '';
  isLoading: boolean = true;

  // Modal states
  showCreateForm: boolean = false;
  showEditForm: boolean = false;
  showDeleteModal: boolean = false;
  selectedUser: UserResponse | null = null;

  // Exponer Math para uso en el template
  Math = Math;

  // Paginación
  currentPage: number = 0; // Backend usa 0-based
  itemsPerPage: number = 10;
  totalPages: number = 1;
  totalElements: number = 0;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsers(this.currentPage, this.itemsPerPage).subscribe({
      next: (response) => {
        this.users = response.content;
        this.filteredUsers = [...this.users];
        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.isLoading = false;
      }
    });
  }

  searchUsers(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm = target.value.toLowerCase();

    if (this.searchTerm) {
      this.filteredUsers = this.users.filter(user =>
        user.username.toLowerCase().includes(this.searchTerm) ||
        user.email.toLowerCase().includes(this.searchTerm) ||
        user.rol.toLowerCase().includes(this.searchTerm)
      );
    } else {
      this.filteredUsers = [...this.users];
    }
  }

  get paginatedUsers(): UserResponse[] {
    return this.filteredUsers;
  }

  goToPage(page: number): void {
    // Convertir de 1-based (UI) a 0-based (backend)
    this.currentPage = page - 1;
    this.loadUsers();
  }

  getRoleBadgeColor(role: string): string {
    switch (role) {
      case 'ROLE_ADMIN':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'ROLE_MODERATOR':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'ROLE_USER':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  }

  openCreateForm(): void {
    this.showCreateForm = true;
  }

  closeCreateForm(): void {
    this.showCreateForm = false;
  }

  handleCreateUser(userData: any): void {
    const createRequest: CreateUserRequest = {
      username: userData.username,
      email: userData.email,
      password: userData.password,
      rol: userData.rol
    };

    this.userService.createUser(createRequest).subscribe({
      next: (response) => {
        console.log('Usuario creado exitosamente:', response);
        this.closeCreateForm();
        this.loadUsers(); // Recargar la lista de usuarios
      },
      error: (error) => {
        console.error('Error al crear usuario:', error);
      }
    });
  }

  editUser(userId: number): void {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      this.selectedUser = user;
      this.showEditForm = true;
    }
  }

  closeEditForm(): void {
    this.showEditForm = false;
    this.selectedUser = null;
  }

  handleEditUser(userData: any): void {
    if (!this.selectedUser) return;

    const updateRequest: UpdateUserRequest = {
      username: userData.username,
      email: userData.email
    };

    this.userService.updateUser(this.selectedUser.id, updateRequest).subscribe({
      next: (response) => {
        console.log('Usuario actualizado exitosamente:', response);
        this.closeEditForm();
        this.loadUsers(); // Recargar la lista de usuarios
      },
      error: (error) => {
        console.error('Error al actualizar usuario:', error);
      }
    });
  }

  deleteUser(userId: number): void {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      this.selectedUser = user;
      this.showDeleteModal = true;
    }
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.selectedUser = null;
  }

  handleDeleteUser(userId: number): void {
    this.userService.deleteUser(userId).subscribe({
      next: () => {
        console.log('Usuario eliminado exitosamente');
        this.closeDeleteModal();
        this.loadUsers(); // Recargar la lista de usuarios
      },
      error: (error) => {
        console.error('Error al eliminar usuario:', error);
        this.closeDeleteModal();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
