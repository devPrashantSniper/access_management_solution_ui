import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/core/services/api.service';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-login',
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

    <!-- RIGHT LOGIN PANEL -->
    <div class="login-panel">

      <div class="login-card">

        <h2>Welcome Back</h2>
        <p class="subtitle">Sign in to continue</p>

        <form #loginForm="ngForm" novalidate>

          <!-- Username -->
          <input class="form-control mb-1"
                 placeholder="Username"
                 name="username"
                 required
                 minlength="3"
                 [(ngModel)]="username"
                 #usernameRef="ngModel">

          <small class="text-danger"
                 *ngIf="usernameRef.invalid && usernameRef.touched">
            Username is required (min 3 characters)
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

          <!-- LOGIN BUTTON -->
          <button class="btn btn-primary w-100"
                  (click)="login()"
                  [disabled]="loginForm.invalid">
            Login
          </button>

        </form>

        <!-- REGISTER LINK -->
        <div class="text-center mt-3">
          <a routerLink="/register">Don't have an account? Register</a>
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
      background: url('/assets/images/background.jpeg') center/cover no-repeat;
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
      display: block;
      margin-bottom: 8px;
    }
  `]
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private api: ApiService,
    private router: Router,
    private toast: ToastService
  ) {}

  login() {
    if (!this.username || !this.password) {
      return;
    }

    this.api.login({
      username: this.username,
      password: this.password
    }).subscribe({
      next: (resp: any) => {

        localStorage.setItem('token', resp.data.token);
        localStorage.setItem('role', resp.data.role);

        this.toast.show(resp.message, resp.statusCode);

        setTimeout(() => {
          if (resp.data.role === 'MANAGER') {
            this.router.navigate(['/manager/pending']);
          } else if (resp.data.role === 'ADMIN') {
            this.router.navigate(['/admin/pending']);
          } else {
            this.router.navigate(['/my-requests']);
          }
        }, 800);
      },

      error: (err) => {
        this.toast.show(err.error.message, err.error.statusCode);
      }
    });
  }
}