import { NgModule  } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthHttpInterceptor, AuthModule } from '@auth0/auth0-angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SideMenuComponent } from './Dashboard/side-menu/side-menu.component';
import { HeadMenuComponent } from './Dashboard/head-menu/head-menu.component';
import { MainComponent } from './Dashboard/main/main.component';
import { ITEGComponent } from './Dashboard/iteg/iteg.component';
import { MEGComponent } from './Dashboard/meg/meg.component';
import { BEGComponent } from './Dashboard/beg/beg.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { SportsComponent } from './Dashboard/sports/sports.component';
import { CultureComponent } from './Dashboard/culture/culture.component';
import { AllNoticeComponent } from './Dashboard/all-notice/all-notice.component';

import { ReactiveFormsModule } from '@angular/forms';
import { OuterComponent } from './mainTemplate/outer/outer.component';
import { InnerComponent } from './mainTemplate/inner/inner.component';
import { AccountComponent } from './Dashboard/account/account.component';
import { GuestComponent } from './Dashboard/guest/guest.component';
import { Form2Component } from './Forms/Forms/form/Forms/form2/form2.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatStepperModule } from '@angular/material/stepper';
import { MatIconModule } from '@angular/material/icon';
import { StepperComponent } from './stepper/stepper.component';
import { PreviewComponent } from './preview/preview.component';
import { FooterComponent } from './Dashboard/footer/footer.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { FormsModule } from '@angular/forms';
//import { TokenInterceptorService } from './services/token-interceptor.service';
import { AuthInterceptor } from './auth.interceptor';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { SuperAdminComponent } from './super-admin/super-admin.component';
import { TruncatePipe } from './truncate.pipe';
import { StaticNoticeBoardComponent } from './static-notice-board/static-notice-board.component';
import { SpinnerComponent } from './spinner/spinner.component';
import {NgxPaginationModule} from 'ngx-pagination'; // <-- import the module
import { ModalComponent } from './modal/modal.component';
import { AnnouncementService } from './services/announcement.service';
import { AdminComponent } from './Dashboard/admin/admin.component';
import { ChildStepperComponent } from './child-stepper/child-stepper.component';
import { NoDataComponent } from './no-data/no-data.component';
import { ToastrModule } from 'ngx-toastr';
import { NgSelectModule } from '@ng-select/ng-select';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { ScrollAnimationDirective } from './scroll-animation.directive';
import { TimeAgoPipe } from './time-ago.pipe';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { ErrorpageComponent } from './errorpage/errorpage.component';
import { DefaultComponent } from './default/default.component';
import { Dropdown1Component } from './dropdown1/dropdown1.component';
import {MatTabsModule} from '@angular/material/tabs';
import { ThemeService } from './theme.service';

@NgModule({
  declarations: [
    AppComponent,
    SideMenuComponent,
    HeadMenuComponent,
    MainComponent,
    ITEGComponent,
    MEGComponent,
    BEGComponent,
    SportsComponent,
    CultureComponent,
    AllNoticeComponent,
    OuterComponent,
    InnerComponent,
    AccountComponent,
    GuestComponent,
    Form2Component,
    StepperComponent,
    PreviewComponent,
    FooterComponent,
    WelcomeComponent,
    SuperAdminComponent,
    TruncatePipe,
    StaticNoticeBoardComponent,
    ModalComponent, AdminComponent,
    SpinnerComponent,
    ChildStepperComponent,
    NoDataComponent,
    LandingPageComponent,
    ScrollAnimationDirective,
    TimeAgoPipe,
    
    ErrorpageComponent,
          DefaultComponent,
          Dropdown1Component,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NgbModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    MatStepperModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    NgxPaginationModule,
    CKEditorModule,
    NgSelectModule,
    NgbDropdownModule ,
    MatTabsModule,
    
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar:true,
      easing:'ease-in',
      // closeButton: true,
      // disableTimeOut:true
    }),
    AuthModule.forRoot({
      domain:'dev-2v6nqrql62h5dwnv.us.auth0.com',
      clientId:'UkrepWEIKkn2CIYLmGIiuU2fdwU34WdH',
      authorizationParams:{
        redirect_uri:window.location.origin
      },
})
],
  providers: [AnnouncementService,ThemeService,
    {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true}
  ],
  bootstrap: [AppComponent,AllNoticeComponent]
})
export class AppModule { }







 
    