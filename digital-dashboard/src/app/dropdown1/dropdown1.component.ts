import { Component, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faUserLock } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { ElementRef, HostListener, ViewChild } from '@angular/core';
@Component({
  selector: 'app-dropdown1',
  templateUrl: './dropdown1.component.html',
  styleUrls: ['./dropdown1.component.scss']
})
export class Dropdown1Component implements OnInit {
  showDropdown = false;
  @ViewChild('dropdown') dropdown: ElementRef | undefined;
  adminDetails: any;
  role: string = '';

  faUser = faUser;
  faUserLock = faUserLock;
  adminprofile:string | ArrayBuffer | null = null
  public imageSrc: string | ArrayBuffer | null =null;
  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
    this.getAdminData();
  }
  constructor(public auth: AuthService,private announcement: AnnouncementService,private router: Router) { }

  ngOnInit(): void {
    this.role = this.announcement.getUserRole()

  this.getAdminData();
  }
  hide(){
    this.showDropdown = false
  }
  getAdminData() {
    this.auth.user$.subscribe(
      user => {
        let notice = {
          'userName': user?.email
        };
        this.announcement.getAdminByEmail(notice).subscribe(
          (adminData) => {
            this.adminDetails = adminData;
            this.adminprofile = adminData.image
            this.imageSrc = this.adminprofile?this.adminprofile:'https://i.pinimg.com/originals/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg'
          },
          (error) => {
            console.error('Error fetching admin details:', error);
          }
        );
      },
      error => {
        console.error('Error fetching user data:', error);
      }
    );
  }
  
  login() {
    this.auth.loginWithRedirect().subscribe(() => {
      // this.router.navigate(['/main']);
    });
  }

  logout() {
    // this.router.navigate(['/main']);
    localStorage.removeItem('role')
    localStorage.removeItem('token')
    this.auth.logout()
  }
  
  @HostListener('document:click', ['$event'])
  clickOutsideDropdown(event: Event) {
    if (this.showDropdown && !this.dropdown?.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }
}
