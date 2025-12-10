import { StorageService } from './StorageService';
import { User } from '@/types/banking';

interface AuthResult {
  success: boolean;
  user?: User;
  message?: string;
}

export class AuthService {
  static login(email: string, password: string): AuthResult {
    const users = StorageService.load<User[]>('users') || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      StorageService.save('currentUser', user);
      return { success: true, user };
    }
    return { success: false, message: 'Email ou mot de passe incorrect' };
  }

  static register(userData: Omit<User, 'id' | 'balance' | 'transactions' | 'createdAt'>): AuthResult {
    const users = StorageService.load<User[]>('users') || [];
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Cet email est déjà utilisé' };
    }
    const newUser: User = {
      id: Date.now(),
      ...userData,
      balance: 100000,
      transactions: [],
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    StorageService.save('users', users);
    return { success: true, user: newUser };
  }

  static logout(): void {
    StorageService.remove('currentUser');
  }

  static getCurrentUser(): User | null {
    return StorageService.load<User>('currentUser');
  }

  static updateUser(updatedUser: User): void {
    const users = StorageService.load<User[]>('users') || [];
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      StorageService.save('users', users);
      StorageService.save('currentUser', updatedUser);
    }
  }
}
