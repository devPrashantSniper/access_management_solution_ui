import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../core/services/api.service';
import { ToastService } from '../core/services/toast.service';

@Component({
  selector: 'app-create-request',
  template: `
  <div class="page">

    <!-- HEADER -->
    <div class="header">
      <div>
        <h2>Create Access Request</h2>
        <p class="subtext">Request system access approval</p>
      </div>

      <a routerLink="/my-requests" class="btn btn-outline-primary">
        Back
      </a>
    </div>

    <!-- CARD -->
    <div class="card" style="max-width: 600px; margin: auto;">

      <div class="mb-3">
        <label class="form-label">Access Type</label>

        <select class="form-control" [(ngModel)]="accessTypeId">
          <option [ngValue]="null">Select Access Type</option>

          <option *ngFor="let accessType of accessTypes"
                  [ngValue]="accessType.id">
            {{ accessType.type }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label">Justification</label>

        <textarea class="form-control"
                  rows="4"
                  [(ngModel)]="justification"
                  placeholder="Enter business justification">
        </textarea>
      </div>

      <button class="btn btn-success w-100"
              (click)="submit()">
        Submit Request
      </button>

    </div>

  </div>
  `
})
export class CreateRequestComponent {

  accessTypeId: number | null = null;
  justification = '';
  accessTypes: any[] = [];

  constructor(
    private api: ApiService,
    private router: Router,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadAccessTypes();
  }

  loadAccessTypes(): void {
  this.api.getAllAccessTypes({}).subscribe({
    next: (res : any) => {
      this.accessTypes = res.data || [] // adjust based on your API response
    },
    error: (err) => {
      console.error('Failed to load access types', err);
    }
  });
}

  submit() {

    if (!this.accessTypeId) {
      this.toast.showError('Please select access type');
      return;
    }

    if (!this.justification || !this.justification.trim()) {
      this.toast.showError('Justification is required');
      return;
    }

    this.api.createRequest({
      accessTypeId: this.accessTypeId,
      businessJustification: this.justification
    }).subscribe({
      next: (res: any) => {

        if (res.statusCode !== 200) {
          this.toast.showError(res.message || 'Request failed');
          return;
        }

        this.toast.showSuccess('Request created successfully');

        setTimeout(() => {
          this.router.navigate(['/my-requests']);
        }, 800);
      },
      error: (err) => {
        this.toast.show(err.error.message,err.error.statusCode);
      }
    });
  }
}