import { Component, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { AllNoticeComponent } from './Dashboard/all-notice/all-notice.component';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'New-Dashboard';
  constructor(public auth: AuthService){}
  ngOnInit(): void {
  }

}



