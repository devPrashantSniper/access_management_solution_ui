import { Component, OnInit } from '@angular/core';
import { ToastService } from './core/services/toast.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  toast: { message: string, type: 'success' | 'error' } | null = null;

  constructor(private toastService: ToastService) {}

  ngOnInit() {

    this.toastService.toastState$.subscribe(data => {

      this.toast = data;

      // auto hide after 3 seconds
      setTimeout(() => {
        this.toast = null;
      }, 1000);

    });

  }
}