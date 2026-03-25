import { Component, OnInit } from '@angular/core';
import { AbstractControl, ValidatorFn, ValidationErrors, FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '@auth0/auth0-angular';
import { LoginService } from 'src/app/services/login.service';
import { Router } from '@angular/router';
import { AnnouncementService } from '../services/announcement.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  animations: [
    // Add your animation definition here
  ],
})
export class ModalComponent {
  userForm: any;
  submitted: boolean = false;

  constructor(private toastr: ToastrService,public auth: AuthService, private loginService: LoginService, private router: Router, public activeModal: NgbActiveModal, private modalService: NgbModal, private fb: FormBuilder, private announcement: AnnouncementService) { }

  ngOnInit(): void {
    this.userForm = this.fb.group({
      username: [
        '',
        [Validators.required],
      ],

      email: [
        '',
        [Validators.required, Validators.email, this.customEmailValidator()],
      ],

    });

  }




  closeResult = '';


  open(content: any) {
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
  // showSpinner:boolean=false;

  submit() {
    this.submitted = true
    if (this.userForm.valid) {
      console.log("form submit")
      let notification = {
        "userName": this.userForm.value.username,
        "userEmail": this.userForm.value.email,
        "departmentName": "All",
        "status": true
      }
      // this.showSpinner=true;
      this.announcement.createNotification(notification).subscribe(
        response => {
          this.submitted = false
          console.log('API Response:', response);
        this.toastr.success(response.message);
        },
        error => {
        this.toastr.error(error.message);
        // this.showSpinner=false;
        }
      );
    }

    else {
      this.markFormGroupTouched(this.userForm);
    }
  }


  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  closeModal() {
    this.activeModal.close();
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
    const emailControl = this.userForm.controls['email'];
    return emailControl.valid && emailControl.value.endsWith('@ssism.org');
  }

}






