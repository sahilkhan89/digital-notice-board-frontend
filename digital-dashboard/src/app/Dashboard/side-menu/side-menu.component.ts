import { Component,  OnInit, TemplateRef } from '@angular/core';
import { faHome, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '@auth0/auth0-angular';
import { LoginService } from 'src/app/services/login.service';
import { Router } from '@angular/router';
import { AbstractControl, ValidatorFn, ValidationErrors, FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { ModalDismissReasons, NgbModal, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { faUserCheck } from '@fortawesome/free-solid-svg-icons';
import { SharedService } from 'src/app/shared.service';
@Component({
  selector: 'app-side-menu',
  // imports: [NgbDatepickerModule],
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss']
})
export class SideMenuComponent implements OnInit {

content: any;


  faHome = faHome;
  faUserPlus=faUserPlus;
  active: any;

  LoginService: any;
  myForm: any;
  modalOpened: boolean = false;
selectedMenu: any;
  role:string='Admin';



openScroll(content: TemplateRef<any>) {
  this.offcanvasService.open(content, { scroll: true });
 
  
}
  constructor(public auth: AuthService, private loginService: LoginService, private router: Router, private modalService: NgbModal, private fb: FormBuilder, private announcement: AnnouncementService,private offcanvasService: NgbOffcanvas, public sharedService:SharedService) {
    this.myForm = this.fb.group({
      email: [
        '',
        [Validators.required, Validators.email, this.customEmailValidator()],
      ],
      username: [
        '',
        [Validators.required],
      ],
    });
  }
  ngOnInit(): void {
    //this.role();
    this.role=this.announcement.getUserRole();
  }
  isSidebarOpen: boolean = false;
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.sharedService.setSidebarWidth(this.isSidebarOpen ? 15 : 0);
  }
  login() {
    this.auth.loginWithRedirect().subscribe(() => {
      // this.router.navigate(['/selectAnnouncement']);
    });
  }
  logout() {
    // this.router.navigate(['/main']);
    console.log("main page.....................");
  }

  closeResult = '';
  open(content: any) {

    this.modalOpened = true;

    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      },
    );
  }



  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }


  submit() {

    if (this.myForm.invalid) {
      return
    }

    let notification = {
      "userName": this.myForm.value.username,
      "userEmail": this.myForm.value.email,
      "departmentName": "All",
      "status": true
    }
    this.announcement.createNotification(notification).subscribe(
      response => {
        console.log('API Response:', response);
        // Handle success
      },
      error => {
        console.error('API Error:', error);
        // Handle error
      }
    );
    this.myForm.reset();


  }

  closeModal() {
    this.modalOpened = false;
  }

  customEmailValidator() {
    return (control: { value: string; }) => {
      const email = control.value as string;

      if (!email.endsWith('@ssism.org')) {
        return { 'invalidEmailDomain': true };
      }

      return null;
    };
  }

  isValidEmailDomain(): boolean {
    const emailControl = this.myForm.controls['email'];
    return emailControl.valid && emailControl.value.endsWith('@ssism.org');
  }

}




