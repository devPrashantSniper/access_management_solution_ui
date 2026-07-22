import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private baseUrl = 'http://localhost:8181';

  constructor(private http: HttpClient) {}

  // ================= AUTH =================
  login(data: any) {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/auth/registerUser`, data);
  }

  logout() {
    return this.http.post(`${this.baseUrl}/auth/logout`, {});
  }

  // ================= USER =================
  createRequest(data: any) {
    return this.http.post(`${this.baseUrl}/requests/createRequest`, data);
  }

  getMyRequests() {
    return this.http.post(`${this.baseUrl}/requests/getMyRequests`, {});
  }

  deleteRequest(data: any) {
    return this.http.post(`${this.baseUrl}/requests/deleteRequest`, data);
  }

  getAuditTrail(data: any) {
    return this.http.post(`${this.baseUrl}/requests/auditTrail`, data);
  }

  getAllAccessTypes(data: any) {
  return this.http.post(`${this.baseUrl}/requests/getAllAccessTypes`, data);
}

  // ================= MANAGER =================
  getPendingRequests() {
    return this.http.post(`${this.baseUrl}/manager/pendingRequest`, {});
  }

  approveRequest(data: any) {
    return this.http.post(`${this.baseUrl}/manager/approveRequest`, data);
  }

  rejectRequest(data: any) {
    return this.http.post(`${this.baseUrl}/manager/rejectRequest`, data);
  }

  // ================= ADMIN =================
  getAdminPendingRequests() {
    return this.http.post(`${this.baseUrl}/admin/pendingRequest`, {});
  }

  processRequest(data: any) {
    return this.http.post(`${this.baseUrl}/admin/processRequest`, data);
  }


  getProfile() {
    return this.http.post(`${this.baseUrl}/requests/profile`, {});
  }

  changePassword(data: any) {
    return this.http.post(`${this.baseUrl}/auth/changePassword`, data);
  }

  getDashboardStats() {
    return this.http.post(`${this.baseUrl}/requests/stats`, {});
  }

  getRequestDetails(data: any) {
    return this.http.post(`${this.baseUrl}/requests/getReqDetails`, data);
  }

}