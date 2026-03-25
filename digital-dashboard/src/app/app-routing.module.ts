import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ITEGComponent } from './Dashboard/iteg/iteg.component';
import { MEGComponent } from './Dashboard/meg/meg.component';
import { BEGComponent } from './Dashboard/beg/beg.component';
import { MainComponent } from './Dashboard/main/main.component';
import { SportsComponent } from './Dashboard/sports/sports.component';
import { CultureComponent } from './Dashboard/culture/culture.component';
import { AllNoticeComponent } from './Dashboard/all-notice/all-notice.component';
import { OuterComponent } from './mainTemplate/outer/outer.component';
import { AccountComponent } from './Dashboard/account/account.component';
import { GuestComponent } from './Dashboard/guest/guest.component';
import { StepperComponent } from './stepper/stepper.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { SuperAdminComponent } from './super-admin/super-admin.component';
import { StaticNoticeBoardComponent } from './static-notice-board/static-notice-board.component';
import { AdminComponent } from './Dashboard/admin/admin.component';
import { ChildStepperComponent } from './child-stepper/child-stepper.component';
import { RoleGuard } from './guard/role.guard';
import { NoDataComponent } from './no-data/no-data.component';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { ErrorpageComponent } from './errorpage/errorpage.component';
import { DefaultComponent } from './default/default.component';

const routes: Routes = [
 { path: '', redirectTo: 'landing', pathMatch: 'full' },
 { path: ' ', redirectTo: '/error' },
 { path: 'landing', component:LandingPageComponent},
 { path: 'staticboard', component:StaticNoticeBoardComponent},
 {
  path: '',
  component: DefaultComponent,
  children: [
    { path: 'main', component: MainComponent },
    { path: 'iteg', component: ITEGComponent },
    { path: 'meg', component: MEGComponent },
    { path: 'beg', component: BEGComponent },
    { path: 'sport', component: SportsComponent },
    { path: 'culture', component: CultureComponent },
    { path: 'all-notice', component: AllNoticeComponent },
    { path: 'outer', component: OuterComponent },
    { path: 'account', component: AccountComponent },
    { path: 'guest', component: GuestComponent },
   { path: 'createNotice', component: StepperComponent, canActivate: [AuthGuard] },  
  { path: 'superadmin', component:SuperAdminComponent,canActivate: [RoleGuard]},
  { path: 'admin', component:AdminComponent,canActivate: [AuthGuard] },
  { path: 'selectDepartment', component:ChildStepperComponent,canActivate: [AuthGuard]},
  { path: 'nodata', component:NoDataComponent},
  ],
  },
  { path :'**' , component:ErrorpageComponent},
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  
})
export class AppRoutingModule { }


