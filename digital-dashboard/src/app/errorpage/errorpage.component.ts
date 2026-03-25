import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-errorpage',
  templateUrl: './errorpage.component.html',
  styleUrls: ['./errorpage.component.scss']
})
export class ErrorpageComponent implements OnInit {
  constructor( private router: Router) 
  { 
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd && !this.routeMatched()) {
        this.router.navigate(['/errorpage']);
      }
    });
  }
  private routeMatched(): boolean {
    // Check if a route has matched
    return this.router.url !== '/errorpage';
  }
  ngOnInit(): void {
  }
}
