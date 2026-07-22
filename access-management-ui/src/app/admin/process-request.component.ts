import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { ApiService } from "../core/services/api.service";
import { ToastService } from "../core/services/toast.service";

@Component({
  selector: 'app-admin-pending-requests',
  template: `
  <div class="page">

    <!-- HEADER -->
    <div class="header">
      <div>
        <h2>
          Admin Requests
          <span class="role-badge">{{ role }}</span>
        </h2>

        <p class="subtext">
          Final processing of approved requests
        </p>
      </div>

      <div class="d-flex gap-2">

        <!-- PROFILE -->
        <button class="btn btn-secondary btn-sm" (click)="loadProfile()">
          Profile
        </button>

        <button class="btn-logout" (click)="logout()">
          Logout
        </button>

      </div>
    </div>


    <!-- DASHBOARD -->
    <div class="row mb-3">

      <div class="col-md-3">
        <div class="card text-center p-3">
          <h6>Total Requests</h6>
          <h3>{{ dashboard.totalRequests }}</h3>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card text-center p-3">
          <h6>Pending</h6>
          <h3 class="text-warning">
            {{ dashboard.pendingRequests }}
          </h3>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card text-center p-3">
          <h6>Approved</h6>
          <h3 class="text-success">
            {{ dashboard.approvedRequests }}
          </h3>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card text-center p-3">
          <h6>Rejected</h6>
          <h3 class="text-danger">
            {{ dashboard.rejectedRequests }}
          </h3>
        </div>
      </div>

    </div>


    <!-- PROFILE CARD -->
    <div class="card mb-3" *ngIf="profile">

      <div class="d-flex justify-content-between align-items-center">
        <h5>Profile</h5>
        <button class="btn btn-sm btn-outline-danger" (click)="closeProfile()">Close</button>
      </div>

      <p><b>Username:</b> {{ profile.username }}</p>
      <p><b>Email:</b> {{ profile.email }}</p>
      <p><b>Role:</b> {{ profile.role }}</p>

      <hr>

      <h6>Change Password</h6>

      <input type="password"
        class="form-control mb-2"
        placeholder="Old Password"
        [(ngModel)]="password.oldPassword">

      <input type="password"
        class="form-control mb-2"
        placeholder="New Password"
        [(ngModel)]="password.newPassword">

      <button class="btn btn-success btn-sm" (click)="changePassword()">
        Change Password
      </button>

    </div>

    <!-- REQUEST DETAILS CARD -->
    <div class="card mb-3" *ngIf="requestDetails">

      <div class="d-flex justify-content-between align-items-center">
        <h5>Request Details</h5>
        <button class="btn btn-sm btn-outline-danger" (click)="closeDetails()">Close</button>
      </div>

      <p><b>ID:</b> {{ requestDetails.requestId }}</p>
      <p><b>Access Type:</b> {{ requestDetails.accessType }}</p>
      <p><b>Status:</b> {{ requestDetails.status }}</p>
      <p><b>Justification:</b> {{ requestDetails.justification }}</p>
      <p><b>Manager Comments:</b> {{ requestDetails.managerComments }}</p>
      <p><b>Admin Comments:</b> {{ requestDetails.adminComments }}</p>
      <p><b>Requested Date:</b> {{ requestDetails.requestedDate }}</p>

    </div>

    <!-- AUDIT -->
    <div class="card" *ngIf="auditHistory.length > 0">

      <div class="d-flex justify-content-between align-items-center">
        <h5>Audit Trail</h5>
        <button class="btn btn-sm btn-outline-danger" (click)="closeAudit()">Close</button>
      </div>

      <table class="table table-sm table-bordered mt-2">
        <thead>
          <tr>
            <th>Action</th>
            <th>Performed By</th>
            <th>Comments</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let h of auditHistory">
            <td>{{ h.action }}</td>
            <td>{{ h.performedBy }}</td>
            <td>{{ h.comments }}</td>
            <td>{{ h.actionDate | date:'medium' }}</td>
          </tr>
        </tbody>
      </table>

    </div>

    <!-- Table CARD -->
    <div class="card">

      <table class="table table-hover align-middle">

        <thead>
          <tr>
            <th>ID</th>
            <th>Requester</th>
            <th>Access Type</th>
            <th>Status</th>
            <th>Justification</th>            
            <th>Comments</th>
            <th width="220">Action</th>
          </tr>
        </thead>

        <tbody>

          <tr *ngFor="let r of requests">

            <td>#{{ r.requestId }}</td>
            <td>{{ r.requester }}</td>
            <td>{{ r.accessType }}</td>

            <td>
              <span class="badge"
                [ngClass]="{
                  'bg-warning': r.status === 'APPROVED_BY_MANAGER',
                  'bg-success': r.status === 'PROCESSED',
                  'bg-danger': r.status === 'REJECTED_BY_MANAGER'
                }">
                {{ r.status }}
              </span>
            </td>
            <td>{{ r.justification }}</td>
            <!-- ADMIN COMMENTS -->
            <td>
              <input
                class="form-control form-control-sm"
                placeholder="Admin comments"
                [(ngModel)]="commentsMap[r.requestId]">
            </td>

            <!-- ACTION -->
            <td>
              <div class="action-wrap">

                <button
                  class="btn btn-primary btn-sm action-btn"
                  (click)="process(r)">
                  ⚙ Process
                </button>

                <button
                  class="btn btn-outline-primary btn-sm action-btn"
                  (click)="viewDetails(r.requestId)">
                  👁 View
                </button>

                <button
                  class="btn btn-outline-dark btn-sm action-btn"
                  (click)="viewAudit(r.requestId)">
                  📜 Audit
                </button>

              </div>
            </td>

          </tr>

          <tr *ngIf="requests.length === 0">
            <td colspan="6" class="empty">
              No requests found
            </td>
          </tr>

        </tbody>
      </table>

    </div>

  </div>
  `
})
export class AdminPendingRequestsComponent implements OnInit {

  requests: any[] = [];
  role: string | null = '';

  profile: any = null;
  requestDetails: any = null;
  auditHistory: any[] = [];

  commentsMap: { [key: number]: string } = {};

  password = {
    oldPassword: '',
    newPassword: ''
  };

  dashboard = {
  totalRequests: 0,
  pendingRequests: 0,
  approvedRequests: 0,
  rejectedRequests: 0
};

  constructor(
    private api: ApiService,
    private router: Router,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.role = localStorage.getItem('role');
    this.loadRequests();
    this.loadDashboard();
  }

  loadRequests() {
    this.api.getAdminPendingRequests().subscribe({
      next: (resp: any) => {
        this.requests = resp.data || [];
        this.commentsMap = {};
        this.toast.show(resp.message, resp.statusCode);
      },
      error: (err) => {
        this.toast.show(err.error.message, err.error.statusCode);
      }
    });
  }

  loadDashboard() {
  this.api.getDashboardStats().subscribe({
    next: (res: any) => {
      this.dashboard = res.data || this.dashboard;
    },
    error: (err) => {
      this.toast.show(err.error?.message || 'Failed to load dashboard', err.error?.statusCode);
    }
  });
}

  process(r: any) {

    this.api.processRequest({
      requestId: r.requestId,
      comments: this.commentsMap[r.requestId] || ''
    }).subscribe({
      next: (resp: any) => {
        this.toast.show(resp.message, resp.statusCode);
        this.loadRequests();
        this.loadDashboard();
      }
    });
  }

  viewDetails(requestId: number) {

    this.api.getRequestDetails({ requestId }).subscribe({
      next: (res: any) => {
        this.requestDetails = res.data;
      },
      error: (err) => {
        this.toast.show(err.error.message, err.error.statusCode);
      }
    });
  }

  loadProfile() {

    this.api.getProfile().subscribe({
      next: (res: any) => {
        this.profile = res.data;
      },
      error: (err) => {
        this.toast.show(err.error.message, err.error.statusCode);
      }
    });
  }

  changePassword() {

    this.api.changePassword(this.password).subscribe({
      next: (res: any) => {
        this.toast.show(res.message, res.statusCode);
        this.password = { oldPassword: '', newPassword: '' };
      },
      error: (err) => {
        this.toast.show(err.error.message, err.error.statusCode);
      }
    });
  }

  logout() {

    this.api.logout().subscribe({
      next: (resp: any) => {
        localStorage.clear();
        this.router.navigate(['/login']);
        this.toast.show(resp.message, resp.statusCode);
      }
    });
  }

    closeProfile() {
    this.profile = null;
  }

  closeDetails() {
    this.requestDetails = null;
  }

  closeAudit() {
    this.auditHistory = [];
  }  

  viewAudit(requestId: number) {
    this.api.getAuditTrail({ requestId }).subscribe({
      next: (res: any) => this.auditHistory = res.data || []
    });
  }
  
}