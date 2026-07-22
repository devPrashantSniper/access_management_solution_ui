import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  private toastSubject = new Subject<{ message: string, type: 'success' | 'error' }>();
  toastState$ = this.toastSubject.asObservable();

  show(message: string, statusCode?: number, fallbackType: 'success' | 'error' = 'success') {

    let type: 'success' | 'error' = fallbackType;

    // ✅ decide based on HTTP status code
    if (statusCode) {
      type = statusCode >= 200 && statusCode < 300 ? 'success' : 'error';
    }

    this.toastSubject.next({ message, type });
  }

  showSuccess(message: string) {
    this.toastSubject.next({ message, type: 'success' });
  }

  showError(message: string) {
    this.toastSubject.next({ message, type: 'error' });
  }
}