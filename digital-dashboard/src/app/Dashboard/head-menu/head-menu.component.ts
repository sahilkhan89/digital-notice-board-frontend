import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { Component , TemplateRef} from '@angular/core';
import { faHome } from '@fortawesome/free-solid-svg-icons';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { AuthService } from '@auth0/auth0-angular';
@Component({
  selector: 'app-head-menu',
  templateUrl: './head-menu.component.html',
  styleUrls: ['./head-menu.component.scss'],
})
export class HeadMenuComponent {

  faHome = faHome;
  faArrowLeft = faArrowLeft;
  active: any;
  role: string = '';
  adminDetails: any;


constructor(private offcanvasService: NgbOffcanvas, public auth: AuthService,private announcement: AnnouncementService) {}

openScroll(content: TemplateRef<any>) {
  this.offcanvasService.open(content, { scroll: true }); 
}
ngOnInit(): void {
  this.role = this.announcement.getUserRole()

  this.getAdminData();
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
}
