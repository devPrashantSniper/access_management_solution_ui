import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { MyRequestsComponent } from './user/my-requests.component';
import { CreateRequestComponent } from './user/create-request.component';
import { AdminPendingRequestsComponent } from './admin/process-request.component';
import { MangerPendingRequestsComponent } from './manager/manager-pending-requests.component';


const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'my-requests', component: MyRequestsComponent },
  { path: 'create-request', component: CreateRequestComponent },

  { path: 'manager/pending', component: MangerPendingRequestsComponent },
  
  { path: 'admin/pending', component: AdminPendingRequestsComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}