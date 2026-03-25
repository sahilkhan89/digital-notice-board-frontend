import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { __values } from 'tslib';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  nForm:any;
userForm: any;
  submitted: boolean =false;
  constructor(private toastr: ToastrService,public announcement:AnnouncementService, public fb:FormBuilder ) { }
  // departments: any[] = 
  // [
  //   {label:'ITEG',value:'Iteg'},
  //   {label:'MEG',value:'Meg'},
  //   {label:'BEG',value:'Beg'},
  //   {label:'Accounts',value:'Accounts'},
  //   {label:'All',value:'All'},
  // ]
  ngOnInit(): void {
    this.userForm = this.fb.group({
      username: [
        '',
        [Validators.required, this.noSpacesValidator,Validators.maxLength(30),Validators.minLength(3)],
      ],

      email: [
        '',
        [Validators.required, Validators.email, this.customEmailValidator(),this.emailValidator],
      ],
      
      departmentName:[
        '',
        [Validators.required]
      ]

    });

  }
  

  emailValidator(control: any) {
    const email = control.value;

    // Customize the regular expression for your email format requirements
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (!email.match(emailRegex)) {
      return { 'emailFormat': true };
    }

    // Check for the required domain
    if (!email.endsWith('@ssism.org')) {
      return { 'invalidEmailDomain': true };
    }

    return null;
  }
  noSpacesValidator(control: any) {
    if (control.value && control.value.trim() === '') {
      return { 'onlySpaces': true };
    }
    return null;
  }
  showSpinner:boolean=false;


  submit() {
    
    this.submitted = true
    if (this.userForm.valid) {
      console.log("form submit")
      let notification = {
        "userName": this.userForm.value.username,
        "userEmail": this.userForm.value.email,
        "departmentName": this.userForm.value.departmentName,
        "status": true
      }
      this.showSpinner=true
      this.announcement.createNotification(notification).subscribe(
        response => {
          this.submitted = false
        this.showSpinner=false
        this.toastr.success(response.message);
        console.log('API Response:', response);

        console.log("deptt",this.userForm.value.departmentName);
        this.resetDropdown(); 
         this.userForm.reset();  
            
       
       
        },
        error => {
        this.toastr.error(error.message);
        this.showSpinner=false
       

          
        }
      );
      console.log(this.userForm.value);
      
      
    }

    else {
      this.markFormGroupTouched(this.userForm);
    }
    
  }
  resetDropdown() {
    this.userForm.get('departmentName').setValue(''); 
  }

  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // closeModal() {
  //   this.activeModal.close();
  // }




  customEmailValidator() {
    return (control: { value: string; }) => {
      const email = control.value as string;

      // if (!email?.includes('@ssism.org')) {
      //   // return { 'invalidSecondValidation': true };
      //   return { 'invalidEmailDomain': true };
      // }
            if (!email || !email.endsWith('@ssism.org')) {
        return { 'invalidEmailDomain': true };
      }
  
      // If both validations pass, return null (no error)
      return;
    };
  }

  
  isValidEmailDomain(): boolean {
    const emailControl = this.userForm.controls['email'];
    return emailControl.valid && emailControl.value.endsWith('@ssism.org');
  }
}
