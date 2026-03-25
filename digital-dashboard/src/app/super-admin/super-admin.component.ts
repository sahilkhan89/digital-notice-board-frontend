import { Component, inject, TemplateRef, ViewEncapsulation, OnInit } from '@angular/core';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AnnouncementService } from '../services/announcement.service';
import { AuthService, User } from '@auth0/auth0-angular';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import { ToastrService } from 'ngx-toastr';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-super-admin',
  templateUrl: './super-admin.component.html',
  styleUrls: ['./super-admin.component.scss']
})
export class SuperAdminComponent implements OnInit {

  faTrash = faTrash;
  faEdit = faEdit;
  // updateUserData: any;
  faSearch = faSearch;
  searchText: string = ''

  private modalService = inject(NgbModal);
  showSpinner: boolean = false;
  CreateAdmin: any;
  upDateForm: any;
  selectedUser: any;
  submitted: boolean = false;
  upSubmitted: boolean = false;
  showNoData: boolean =false;
  skeleton:any[]=[1,2,3,4,5,6,7,8,9,10,11,12]
  constructor(private toastr: ToastrService, public auth: AuthService, private announcement: AnnouncementService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.getAllAdmin();

    this.CreateAdmin = this.fb.group({
      userName: ['', [Validators.required,this.noSpacesValidator,Validators.maxLength(30),Validators.minLength(3)],], 
      // ,Validators.minLength(4)   
      // email: ['', [Validators.required, Validators.email, this.customEmailValidator(),this.emailValidator],],
    // [Validators.required, Validators.email, this.customEmailValidator(),this.emailValidator],
    email: ['', [Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'),  Validators.email, this.customEmailValidator()],],
      departmentName: ['', Validators.required],
      // category: [''],
      // departmentName: ['', Validators.required],
      // category: ['', Validators.required],
      address: ['', [Validators.required, this.noSpacesValidator, Validators.maxLength(50)],],
      contact: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    });

    this.upDateForm = this.fb.group({
      userName: ['', [Validators.required,this.noSpacesValidator,Validators.maxLength(30),Validators.minLength(3)],],
      email: ['', [Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'),  Validators.email, this.customEmailValidator()],],
      // email: ['', [Validators.required, Validators.email, this.customEmailValidator(),this.emailValidator],],
      departmentName: ['', Validators.required],
      // category: [''],
      address: ['', [Validators.required, this.noSpacesValidator, Validators.maxLength(50)],],
      contact: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    });
   
  }
  noSpacesValidator(control: any) {
    if (control.value && control.value.trim() === '') {
      return { 'onlySpaces': true };
    }
    return null;
  }
  isDivVisible = false;

  showDiv() {
    this.isDivVisible = true;
  }
  openVerticallyCentered(content: TemplateRef<any>) {
    this.submitted = false;
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      centered: true,
      size :'lg'
    };
    this.modalService.open(content,modalOptions);
  }
  
  openEditModal(edit: any, user: any) {
    this.selectedUser = user;
    this.upDateForm.patchValue({
      userName: user.userName,
      email: user.email,
      departmentName: user.departmentName,
      // category: user.category,
      address: user.address,
      contact: user.contact
    });
    console.log(this.upDateForm.value);
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      centered: true,
      size :'lg'
    };
    this.modalService.open(edit, modalOptions);
  }
  editUser() {
    this.upSubmitted = true;
    if (this.upDateForm.valid) {

      const userId = this.selectedUser.id;
      const updatedData = {
        "id": userId,
        "userName": this.upDateForm.value.userName,
        "email": this.upDateForm.value.email,
        "role": "Admin",
        "departmentName": this.upDateForm.value.departmentName,
        // "category": this.upDateForm.value.category,
        "address": this.upDateForm.value.address,
        "contact": this.upDateForm.value.contact,
        "status": "enable",
      };
      this.announcement.updateUser(updatedData).subscribe(
        (response) => {

          console.log('User updated successfully:', response);
          this.modalService.dismissAll();
          console.log("dept",this.upDateForm.value.departmentName);
          this.toastr.success(response.message);
          this.getAllAdmin();
        },
        (error) => {
          console.error('Error updating user:', error);
          this.toastr.error(error.message);

        }
      );
      
      
      this.closeModal();
    }
  }

  
  openDeleteModal(del: any, val: any) {
    this.selectedUser = val;
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      centered: true 
    };
    this.modalService.open(del, modalOptions);
  }
  deleteUser() {
    let AdminDelete = {
      "id": this.selectedUser.id,
      "userName": this.selectedUser.userName,
      "email": this.selectedUser.email,
      "role": "Admin",
      "departmentName": this.selectedUser.departmentName,
      // "category": this.selectedUser.category,
      "createdBy": this.selectedUser.createdBy,
      "address": this.selectedUser.address,
      "contact": this.selectedUser.contact,
      "status": "disable"
    }
    this.announcement.updateUser(AdminDelete).subscribe({
      next: (res) => {
        this.toastr.success(res.message);

        this.getAllAdmin();
      },
      error: console.log,
      //  this.toastr.error(error.message);
    });
    this.closeModal();
  }
  //======================

  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  closeModal() {

    this.modalService.dismissAll();
    // this.CreateAdmin.reset();
  }

  resets() {
    this.CreateAdmin.reset();
  }

  // =======================
  admin() {
    this.submitted = true;
    if (this.CreateAdmin.valid) {
      console.log(this.CreateAdmin.value);

      let createAdmin = {
        "userName": this.CreateAdmin.value.userName,
        "email": this.CreateAdmin.value.email,
        "departmentName": this.CreateAdmin.value.departmentName,
        // "category": this.CreateAdmin.value.category,
        "createdBy": "sahilk.bca2021@ssism.org",
        "address": this.CreateAdmin.value.address,
        "contact": this.CreateAdmin.value.contact,

      }
      this.showSpinner = true;
      this.announcement.createAdmins(createAdmin).subscribe(
        (data) => {

          this.showSpinner = false;
          this.toastr.success(data.message);
          this.getAllAdmin();
          console.log('API Response: ', data);
          this.CreateAdmin.reset();
          // console.log(data);
        },
        (error) => {
          console.log(error);
          this.showSpinner = false;
          this.toastr.error(error.message);
          this.closeModal();
          // this.CreateAdmin.reset();
          console.log(this.CreateAdmin.value)
        }
      );

    }
    else {
      this.markFormGroupTouched(this.CreateAdmin);
    }

  }
  //==============================




  //======================================
  userData: any[] = [];
  currentPage = 1;
  itemsPerPage: number = 10;
  totalCount: number = 0;
  id: any;

  dataIsAvailable: boolean = false;


  getAllAdmin() {
    this.showSpinner = true;
    this.announcement.getAdmins(this.currentPage - 1, this.itemsPerPage).subscribe(
      (data) => {
        this.showSpinner = false;
        console.log(data);
        this.totalCount = data.count
       this.userData = data.data
        if(this.userData.length ===0 ){
        this.showNoData=true;
        }
        this.dataIsAvailable = true;

      },
      (error) => {
        console.log(error);
        this.showSpinner = false;
      }
    );
    this.closeModal();
  }

  //==================================
  // emailValidator(control: any) {
  //   const email = control.value;

  //   // Customize the regular expression for your email format requirements
  //   const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

  //   if (!email.match(emailRegex)) {
  //     return { 'emailFormat': true };
  //   }
  //   // Check for the required domain
  //   if (!email.endsWith('@ssism.org')) {
  //     return { 'invalidEmailDomain': true };
  //   }
  //   return null;
  // }

  customEmailValidator() {
    return (control: { value: string; }) => {
      const email = control.value as string;

      if (!email || !email.endsWith('@ssism.org')) {
        return { 'invalidEmailDomain': true };
      }

      return null;
    };
  }

  isValidEmailDomain(): boolean {
    const emailControl = this.CreateAdmin.controls['email'];
    return emailControl.valid && emailControl.value.endsWith('@ssism.org');
  }

  changePage(event: number) {
    this.currentPage = event
    console.log(this.currentPage);

    this.getAllAdmin()
  }

  search(event: any) {
    this.searchText = event.target.value
    if(this.searchText === ''){
     this.getAllAdmin();
    }
  }

  searchValue(searchValue: any) {
    this.showSpinner = true;
    console.log(searchValue)
    this.announcement.adminSearch(searchValue).subscribe(
      (data) => {
        this.showSpinner = false;
        console.log(data);
        this.userData = data.data
        if(this.userData.length ===0 ){
          this.showNoData=true;
                  }
        this.totalCount = data.count
      },
      (error) => {
        console.log(error);
        
      }
    );
  }
}