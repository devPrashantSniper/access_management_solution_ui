import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/core/services/api.service';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-register',
  template: `
  <div class="login-container">

    <!-- LEFT BRAND PANEL -->
    <div class="branding-panel">
      <div class="branding-content">
        <h1>Access Management Solutions</h1>
        <p>Secure • Govern • Control</p>

        <div class="features">
          <div>✔ Access Request Management</div>
          <div>✔ Approval Workflow</div>
          <div>✔ Role Based Access Control</div>
          <div>✔ Audit & Compliance Tracking</div>
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="login-panel">

      <div class="login-card">

        <h2>Create Account</h2>
        <p class="subtitle">Register to get started</p>

        <form #registerForm="ngForm" novalidate>

          <!-- Username -->
          <input class="form-control mb-1"
                 placeholder="Username"
                 name="username"
                 required
                 minlength="3"
                 maxlength="20"
                 [(ngModel)]="username"
                 #usernameRef="ngModel">

          <small class="text-danger"
                 *ngIf="usernameRef.invalid && usernameRef.touched">
            Username must be 3–20 characters
          </small>

          <!-- Email -->
          <input class="form-control mb-1"
                 placeholder="Email"
                 name="email"
                 required
                 email
                 [(ngModel)]="email"
                 #emailRef="ngModel">

          <small class="text-danger"
                 *ngIf="emailRef.invalid && emailRef.touched">
            Enter a valid email
          </small>

          <!-- Password -->
          <input class="form-control mb-1"
                 type="password"
                 placeholder="Password"
                 name="password"
                 required
                 minlength="6"
                 [(ngModel)]="password"
                 #passwordRef="ngModel">

          <small class="text-danger"
                 *ngIf="passwordRef.invalid && passwordRef.touched">
            Password must be at least 6 characters
          </small>

          <!-- Role -->
          <select class="form-control mb-3"
                  name="roleName"
                  required
                  [(ngModel)]="roleName"
                  #roleRef="ngModel">

            <option value="EMPLOYEE">EMPLOYEE</option>
            <option value="MANAGER">MANAGER</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          <small class="text-danger"
                 *ngIf="roleRef.invalid && roleRef.touched">
            Role is required
          </small>

          <!-- Button -->
          <button class="btn btn-success w-100"
                  (click)="register()"
                  [disabled]="registerForm.invalid">
            Register
          </button>

        </form>

        <!-- LOGIN LINK -->
        <div class="text-center mt-3">
          <a routerLink="/login">Already have an account? Login</a>
        </div>

      </div>

    </div>

  </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      min-height: 100vh;
      font-family: Arial, sans-serif;
      background: url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80')
        no-repeat center center/cover;
      position: relative;
    }

    .login-container::before {
      content: "";
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
    }

    .branding-panel,
    .login-panel {
      position: relative;
      z-index: 1;
    }

    .branding-panel {
      flex: 1;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 50px;
    }

    .branding-content {
      max-width: 500px;
    }

    .branding-content h1 {
      font-size: 44px;
      margin-bottom: 20px;
    }

    .branding-content p {
      font-size: 20px;
      opacity: 0.9;
      margin-bottom: 30px;
    }

    .features div {
      margin: 10px 0;
      font-size: 18px;
    }

    .login-panel {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .login-card {
      width: 380px;
      background: rgba(255,255,255,0.95);
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }

    .subtitle {
      text-align: center;
      color: #666;
      margin-bottom: 25px;
    }

    a {
      text-decoration: none;
      font-size: 14px;
    }

    .text-danger {
      font-size: 12px;
      color: red;
      margin-bottom: 8px;
      display: block;
    }
  `]
})
export class RegisterComponent {

  username = '';
  email = '';
  password = '';
  roleName = 'EMPLOYEE';

  constructor(
    private api: ApiService,
    private router: Router,
    private toast: ToastService
  ) {}

  register() {
    if (!this.username || !this.email || !this.password || !this.roleName) {
      return;
    }

    this.api.register({
      username: this.username,
      email: this.email,
      password: this.password,
      roleName: this.roleName
    }).subscribe({
      next: (resp: any) => {
        this.toast.show(resp.message, resp.statusCode);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.toast.show(err.error.message, err.error.statusCode);
      }
    });
  }
}