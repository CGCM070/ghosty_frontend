import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../service/auth.service';
import { User } from '../../../../models';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  currentUser: User | null = null;
  users: any[] = [];
  filteredUsers: any[] = [];
  searchTerm: string = '';
  isLoading: boolean = true;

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
    const roles = ['ROLE_USER', 'ROLE_ADMIN', 'ROLE_MODERATOR'];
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

  getStatusColor(status: string): string {
    switch (status) {
      case 'Activo':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Inactivo':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Suspendido':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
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

  editUser(userId: number): void {
    console.log('Editar usuario:', userId);
    // TODO: Implementar edición de usuario
  }

  deleteUser(userId: number): void {
    console.log('Eliminar usuario:', userId);
    // TODO: Implementar eliminación de usuario
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
