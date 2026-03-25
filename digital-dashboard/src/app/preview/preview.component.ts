import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { AuthService } from '@auth0/auth0-angular';
// import { FormDataService } from 'src/app/services/form-data.service';
//import { AnnouncementService } from '../services/announcement.service';


@Component({
  selector: 'app-preview',
  templateUrl: './preview.component.html',
  styleUrls: ['./preview.component.scss']
})
export class PreviewComponent implements OnInit {
  html: any;
  constructor(private sanitizer:DomSanitizer){}
  ngOnInit(): void {
    let rawHtml = this.previewValue.description
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    console.log('%c [ this.html ]-23', 'font-size:13px; background:pink; color:#bf2c9f;', this.html)
    console.log('%c [ this.previewValue.description ]-22', 'font-size:13px; background:pink; color:#bf2c9f;', this.previewValue.description)
  }
  @Input() previewValue:any

  
}
