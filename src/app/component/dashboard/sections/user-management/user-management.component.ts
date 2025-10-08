import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../service/auth.service';
import { User } from '../../../../models';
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
  users: any[] = [];
  filteredUsers: any[] = [];
  searchTerm: string = '';
  isLoading: boolean = true;

  // Modal states
  showCreateForm: boolean = false;
  showEditForm: boolean = false;
  showDeleteModal: boolean = false;
  selectedUser: any = null;

  // Exponer Math para uso en el template
  Math = Math;

  // Paginación
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadUsers();
  }

  loadUsers(): void {
    // TODO: Implementar cuando el servicio esté disponible
    // Por ahora, datos de ejemplo
    setTimeout(() => {
      this.users = this.generateMockUsers();
      this.filteredUsers = [...this.users];
      this.totalPages = Math.ceil(this.filteredUsers.length / this.itemsPerPage);
      this.isLoading = false;
    }, 1000);
  }

  generateMockUsers(): any[] {
    const roles = ['ROLE_USER', 'ROLE_ADMIN'];
    const statuses = ['Activo', 'Inactivo', 'Suspendido'];
    return Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      username: `usuario${i + 1}`,
      email: `usuario${i + 1}@example.com`,
      roles: [roles[Math.floor(Math.random() * roles.length)]],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
    }));
  }

  searchUsers(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm = target.value.toLowerCase();
    
    if (this.searchTerm) {
      this.filteredUsers = this.users.filter(user =>
        user.username.toLowerCase().includes(this.searchTerm) ||
        user.email.toLowerCase().includes(this.searchTerm) ||
        user.roles.some((role: string) => role.toLowerCase().includes(this.searchTerm))
      );
    } else {
      this.filteredUsers = [...this.users];
    }
    
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.filteredUsers.length / this.itemsPerPage);
  }

  get paginatedUsers(): any[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredUsers.slice(start, end);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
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
    console.log('Crear usuario:', userData);
    // TODO: Implementar creación de usuario con el servicio
    this.closeCreateForm();
  }

  editUser(userId: number): void {
    this.selectedUser = this.users.find(u => u.id === userId);
    if (this.selectedUser) {
      this.showEditForm = true;
    }
  }

  closeEditForm(): void {
    this.showEditForm = false;
    this.selectedUser = null;
  }

  handleEditUser(userData: any): void {
    console.log('Editar usuario:', userData);
    // TODO: Implementar edición de usuario con el servicio
    this.closeEditForm();
  }

  deleteUser(userId: number): void {
    this.selectedUser = this.users.find(u => u.id === userId);
    if (this.selectedUser) {
      this.showDeleteModal = true;
    }
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.selectedUser = null;
  }

  handleDeleteUser(userId: number): void {
    console.log('Eliminar usuario:', userId);
    // TODO: Implementar eliminación de usuario con el servicio
    // Por ahora, eliminar del array local
    this.users = this.users.filter(u => u.id !== userId);
    this.filteredUsers = this.filteredUsers.filter(u => u.id !== userId);
    this.totalPages = Math.ceil(this.filteredUsers.length / this.itemsPerPage);
    
    // Ajustar página actual si es necesario
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }
    
    this.closeDeleteModal();
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
