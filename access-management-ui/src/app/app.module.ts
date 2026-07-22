import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { CreateRequestComponent } from './user/create-request.component';
import { MyRequestsComponent } from './user/my-requests.component';
import { LoginComponent } from './auth/login/login.component';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { MangerPendingRequestsComponent } from './manager/manager-pending-requests.component';
import { AdminPendingRequestsComponent } from './admin/process-request.component';
import { RegisterComponent } from './auth/register/register.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    MangerPendingRequestsComponent,
    AdminPendingRequestsComponent,
    CreateRequestComponent,
    MyRequestsComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [{      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true}],
  bootstrap: [AppComponent]
})
export class AppModule { }
