import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { ModalComponent } from 'src/app/modal/modal.component';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { inject, TemplateRef, ViewEncapsulation } from '@angular/core';
import { faBook, faBookMedical, faBookReader, faBriefcase, faCalculator, faChess, faTrash } from '@fortawesome/free-solid-svg-icons';
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import { faCamera } from '@fortawesome/free-solid-svg-icons';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, Validators } from '@angular/forms';
import { response } from 'express';
import { logError } from '@ckeditor/ckeditor5-utils';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { darkArray } from 'src/app/theme';
import { lightArray } from 'src/app/theme';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
[x: string]: any;
faCamera = faCamera;
allImages : any;
  backgroundImageId:any;
  backgroundImage:any;
  desc:any;
  Color ='';
  Color2 ='';
  @Output() cardClicked = new EventEmitter<void>();
  @ViewChild('file_input') fileInput!: ElementRef;
  private modalService = inject(NgbModal);
@Input() card:any;
  @Input()
  isCkeditorDescription!: boolean;
url="https://s.clipartkey.com/mpngs/s/112-1124283_profile-profile-clipart.png";
onSelect(event:any) {
  let fileType = event.target.files[0].type;
  if (fileType.match(/image\/*/)) {
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (event: any) => {
      this.url = event.target.result;
    };
  } else {
    window.alert('Please select correct image format');
  }
}
public Editor = ClassicEditor;
public editorConfig: any = {
  toolbar: {
    items: [
      'heading',
      '|',
      'bold',
      'italic',
      'alignment',
      '|',
      'numberedList',
      'bulletedList',
      'undo',
      'redo',
      '|',
      'insertTable',
      'tableColumn',
      'tableRow',
      'mergeTableCells',
      'splitTableCells',
      'removeFormat',
      'horizontalLine',],
  },
};
  isCardSelected?: boolean;
  currentDate: string = new Date().toISOString().split('T')[0];
  endDate: any = new Date();
  isSelected: any;
  html: any;
  id: any;
  adminDetails: any;
  username:any
  adminNotices: any;
  selectedNotice:any;
  faTrash = faTrash;
faEdit = faEdit;
faBookReader=faBookReader;
faBook=faBook;
faBookMedical=faBookMedical;
faBriefcase=faBriefcase;
faCalculator=faCalculator;
faChess=faChess;
role: string = '';
 
  showCamera: boolean = false;  
  public selectedFile: File | null = null;
  public imageSrc: string | ArrayBuffer | null =null;
userForm: any;
upSubmitted: boolean = false;
adminprofile:string | ArrayBuffer | null = null
base64Images: any[] = [];
  files: File[] = [];
  fileArray: any
  uploadImages: boolean = false;
  constructor(private cdr: ChangeDetectorRef,private toastr: ToastrService,private http: HttpClient, private auth: AuthService, private announcement: AnnouncementService, private sanitizer: DomSanitizer,private fb: FormBuilder) {

  
  }

  showSpinner_ :boolean = false
  selectedUser:any;
  modalForm:any;

  ngOnInit(): void {
  this.role = this.announcement.getUserRole()
  console.log('%c [ this.role ]-117', 'font-size:13px; background:pink; color:#bf2c9f;', this.role)

    this.getAdminData();
    this.userForm = this.fb.group({
      username: ['',[Validators.required, this.noSpacesValidator,Validators.maxLength(30),Validators.minLength(3)],],
      contact: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      address: ['', [Validators.required, this.noSpacesValidator, Validators.maxLength(50)],]
    });

    this.modalForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      startDate: ['', [Validators.required, this.validateStartDate.bind(this)],],
      endDate: ['', [Validators.required, this.validateEndDate.bind(this)],],
      
    });
   
  }

  validateStartDate(control: { value: string | number | Date; }) {
    if (!control.value) {
      return null;
    }
    const selectedDate = new Date(control.value);
  
    if (isNaN(selectedDate.getTime())) {
      return { 'invalidStartDate': true };
    }
  
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    if (selectedDate < currentDate) {
      return { 'invalidStartDate': true };
    }
    return null;
  }
  skeleton:any[]=[1,2,3,4,5,6,7,8,9];
  
 validateEndDate(control: { value: string | number | Date; }) {
    if (!control.value) {
      return null;
    }
  
    const selectedDate = new Date(control.value);
    if (isNaN(selectedDate.getTime())) {
      return { 'invalidEndDate': true };
    }
  
    const currentDate = new Date();
    const startDate = this.modalForm.get('startDate').value; 
    const endDate = this.modalForm.get('endDate').value;     
  
    if (endDate && (endDate < currentDate || endDate < startDate)) {
      return { 'invalidEndDate': true };
    }
  
    return null;
  }

//==================
  openEditNotice(edit:any, card:any){
    if(card.status!=='disable'){
      this.selectedNotice = card;
      let description
      if (this.isHTML(this.selectedNotice.description)) {
        // Sanitize HTML data
        description = this.sanitizer.bypassSecurityTrustHtml(this.selectedNotice.description);
        description = this.sanitizer.sanitize(1, description); // Get the sanitized text content
      } else {
        // Plain text, no need to sanitize
        description = this.selectedNotice.description;
      }
      this.modalForm.patchValue({
       title:this.selectedNotice.noticeTitle,
       description:description ,
      // description:this.selectedNotice.description,
       startDate:this.selectedNotice.noticeStartDate,
       endDate:this.selectedNotice.noticeEndDate
      //  timeDuration:this.selectedNotice.timeDuration
     });
     const modalOptions: NgbModalOptions = {
       backdrop: 'static',
       centered: true 
     };
     this.modalService.open(edit, { centered: true, size:'xl',  windowClass: 'custom-modal-size' });
    //  this.modalService.open(edit)  
    }
 }
 isHTML(str: string): boolean {
  // Simple check if the string contains HTML tags
  return /<\/?[a-z][\s\S]*>/i.test(str);
}
isPlainText(text:any): boolean {
  return typeof text === 'string' && !this.isHTML(text as string);
}
imgs:any;

 UpdateNotice(){
  this.showSpinner=true
  this.closeModal();
  let UpdateNotice=
  {
    "noticeId": this.selectedNotice.noticeId,
    "noticeTitle": this.modalForm.value.title,
    "description":this.modalForm.value.description,
    "category": this.selectedNotice.category,
    "departmentName": this.selectedNotice.departmentName,
    "createdBy":  this.selectedNotice.createdBy,
    "noticeStartDate": this.selectedNotice.startDate,
    "noticeEndDate": this.modalForm.value.endDate,
    "noticeCreatedDate":this.selectedNotice.noticeCreatedDate,
  //  "images_url":this.base64Images.length > 0 ? this.base64Images:this.card.images_url,
   "images_url": this.base64Images.length > 0 ? this.base64Images : this.card?.images_url,
   "important":this.selectedNotice.important,
   "status": "enable",
   "noticeBackground": this.selectedNotice.noticeBackground,
   "timeDuration": this.selectedNotice.timeDuration

  }
  this.announcement.updateNotices(UpdateNotice).subscribe(
    (response) => {
      this.showSpinner=false
        this.imgs=this.adminNotices.card?.images_url;
      this.submitted=false
      // this.modalService.dismissAll();
      this.toastr.success('Notice Updated Successfully');
      if(this.role==='SuperAdmin'){
        this.getScheduleNoticesAlln();
      }
      else{
        this.getScheduleNotices(this.username);
        
      }

      this.getAdminNotices(this.username);

                 
    },
    (error) => {
      console.error('Error updating user:', error);
      this.toastr.error(error.message);
      this.showSpinner=false
      
    }
  );
  }
  onFilesSelected(event: any): void {
    const selectedFiles: FileList = event.target.files;
    for (let i = 0; i < selectedFiles.length; i++)
     {const file = selectedFiles[i];
      const maxSize = 3 * 1024 * 1024; // 3 MB
      if (file.size > maxSize) {
        alert(`File "${file.name}" exceeds the maximum allowed size of 3 MB.`);
        continue; // Skip processing this file
      }
      this.files.push(file);
    }
    this.fileArray = event.target.files[0] as File
    console.log('%c [ this.fileArray ]-310', 'font-size:13px; background:pink; color:#bf2c9f;', this.fileArray)
    this.convertToBase64(this.fileArray);

  }

  convertToBase64(file: File): void {
    
    if (file) {
      const maxSize = 3 * 1024 * 1024; // 3 MB

  if (file.size > maxSize) {
    alert(`File "${file.name}" exceeds the maximum allowed size of 3 MB.`);
    return; // Skip processing this file
  }
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // let imageData = reader.result
        // const base64DataOnly = imageData.split(",")[1];
        this.base64Images.push(reader.result);
        console.log('Base64 Images:', this.base64Images);
        // this.cdr.detectChanges(); // Trigger change detection
      };
      reader.readAsDataURL(file);
    }
    
  }
 
  removeFile(index: number): void {
    if (index >= 0 && index < this.files.length) {
      this.files.splice(index, 1);
      this.base64Images.splice(index, 1);
    }
  }

 
    
  noSpacesValidator(control: any) {
    if (control.value && control.value.trim() === '') {
      return { 'onlySpaces': true };
    }
    return null;
  }
    // this.getAdminNotices();
  
  sanitizeHtml(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  openEditModal(edit: any) {
    
  this.showCamera = true   
  this.modalService.open(edit, { centered: true });
   this.selectedUser = this.adminDetails;
  
    this.userForm.patchValue({
      username:this.adminDetails.userName,
      address:this.adminDetails.address,
      contact:this.adminDetails.contact,
    //  image: this.imageSrc,
    })
  }


  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] as File; 
    this.getImageSrc();
  }

  uploadProfilePicture(): void {
    if (this.selectedFile) {
    } else {
      console.warn('No file selected');
    }
  }
  getImageSrc(): void {
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.readAsDataURL(this.selectedFile);
      reader.onload = () => {
        this.imageSrc = reader.result;
        this.cdr.detectChanges(); // Trigger change detection
      };
    }
  }

  submitted: boolean = false;
  
  editProfile(){
  this.submitted=true;
  this.showSpinner_=true
  if (this.userForm.valid) {
     let data = {
      "id": this.adminDetails.id,
      "userName": this.userForm.value.username,
      "email": this.adminDetails.email,
      "role": this.adminDetails.role,
      "departmentName": this.adminDetails.departmentName,
      "category": this.adminDetails.category,
      "image": this.imageSrc,
      "address": this.userForm.value.address,
      "contact": this.userForm.value.contact,
      "status": this.adminDetails.status
    }
 this.announcement.updateUser(data).subscribe(
      (response) => {
        this.showSpinner_=false
    this.userForm.reset();
     this.submitted=false
        // this.modalService.dismissAll();
        this.toastr.success(response.message);
        // this.getAllAdmin();
        this.getAdminData();            
      },
      (error) => {
        console.error('Error updating user:', error);
        this.toastr.error(error.message);
        this.showSpinner_=false

      }
    );
    this.closeModal();
  }
}
  openFileInput(){
    this.fileInput.nativeElement.click();
  }
  // edits(){
  //   this.showCamera = true
  // }

  dataIsAvailable: boolean = false; 
  noHistory:boolean = false;
  noHistory1:boolean = false;

  showSpinner: boolean = false;

  getAdminData() {
    this.showSpinner=true;
    this.auth.user$.subscribe(
      user => {
        let notice = {
          'userName': user?.email
        };
        this.username = notice.userName
            this.getAdminNotices(notice.userName);
           
            console.log('role print',this.username )
        this.announcement.getAdminByEmail(notice).subscribe(
          (adminData) => {
            this.showSpinner=false;
            this.adminDetails = adminData;
           
            this.adminprofile = adminData.image
            this.imageSrc = this.adminprofile?this.adminprofile:'https://i.pinimg.com/originals/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg'
          },
          (error) => {
            console.error('Error fetching admin details:', error);
            this.showSpinner=false;
          }
        );
      },
      error => {
        console.error('Error fetching user data:', error);
      }
    );
  }

  showFirstDiv = true;
  showOtherDiv = false;
  toggleOtherDiv() {
    this.showOtherDiv = !this.showOtherDiv;
    this.showFirstDiv = !this.showFirstDiv;
  }
  scheduledNotices:any;
  showNoData: boolean=false;
  getAdminNotices(userName:any) {
   this.showSpinner=true;
    this.announcement.getNoticeByAdmin(userName,this.currentPage - 1, this.itemsPerPage).subscribe(
      (notices: any) => {
        this.adminNotices = notices.data;
      // this.scheduledNotices = this.adminNotices.filter((notice: { status: string; }) => notice.status === 'draft');
      // enableDisableNotices = this.adminNotices.filter(notice => notice.status === 'enable' || notice.status === 'disable');
        this.desc = this.adminNotices.description;
        if(this.adminNotices.length === 0){
          this.showNoData=true;
        }
        this.totalCount = notices.count
        this.dataIsAvailable=true;
        if(this.adminNotices.length === 0){
          this.noHistory = true
        }
        else{
          this.noHistory = false
        }
        this.showSpinner=false;

      },
      (error: any) => {
        console.error('Error fetching admin notices:', error);
        this.showSpinner=false;

      }
    );
   
}
getScheduleNotices(userName:any){
  this.showSpinner=true;
this.currentPage=1;
  this.announcement.getScheduleNotices1(userName,this.currentPage - 1, this.itemsPerPage).subscribe(
    (notices1)=>{
      this.scheduledNotices = notices1.data;
      console.log(notices1);
     
      this.desc = this.scheduledNotices.description;
      if(this.scheduledNotices.length === 0){
        this.showNoData=true;
      }
      this.totalCount1 = notices1.count
      this.dataIsAvailable=true;
      if(this.scheduledNotices.length === 0){
        this.noHistory1 = true
      }
      else{
        this.noHistory1 = false
      }
      this.showSpinner=false;

    },
    (error: any) => {
      console.error('Error fetching admin notices:', error);
      this.showSpinner=false;

    }
  );
}
getScheduleNoticesAlln(){
  this.showSpinner=true;
  this.currentPage=1;
  this.announcement.getScheduleNoticesAll().subscribe(
    (notices1)=>{
      this.scheduledNotices = notices1;
      console.log(notices1);
     
      this.desc = this.scheduledNotices.description;
      if(this.scheduledNotices.length === 0){
        this.showNoData=true;
      }
      this.totalCount1 = notices1.count
      this.dataIsAvailable=true;
      if(this.scheduledNotices.length === 0){
        this.noHistory1 = true
      }
      else{
        this.noHistory1 = false
      }
      this.showSpinner=false;

    },
    (error: any) => {
      console.error('Error fetching admin notices:', error);
      this.showSpinner=false;

    }
  );
}
currentPage = 1;
itemsPerPage: number = 12;
totalCount: number = 0;
totalCount1: number = 0;



changePage(event: number) {
  this.currentPage = event
  // this.currentPage=1
 this.getAdminNotices(this.username);
 this.scheduledNotices(this.username);
}


selectedCard: boolean = false;

selectItem(card: any, content: TemplateRef<any>): void {
  this.selectedCard = card;
  this.allImages = card.images_url;
  this.id = card.noticeId;
  this.desc = card.description;
  const darkItem = darkArray.find(item => item.id === card.noticeBackground);
  const lightItem = lightArray.find(item => item.id === card.noticeBackground);
  this.backgroundImage = darkItem ? darkItem.img : (lightItem?.img || '');

  this.Color = card.noticeBackground && darkArray.some(item => item.id === card.noticeBackground) ? 'white' : 'black';
  this.Color2 = card.noticeBackground && darkArray.some(item => item.id === card.noticeBackground) ? 'white' : '#4B49AC';
  const modalOptions: NgbModalOptions = {
    backdrop: 'static',
    size: 'xl'
  };

  this.modalService.open(content, modalOptions);
}

convertHtml(desc: any, limit: number) {
  if (desc?.length > limit) {
    return desc.substring(0, limit) + '...';
  }
  let rawHtml = desc;
  this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
  return this.html;
}
htmlTextContent:any

convertHtml1(desc: any) {
  let rawHtml = desc;
  this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
  this.htmlTextContent = this.sanitizer.sanitize(1, this.html); // Get the sanitized text content

  return this.html;
}



openDeleteModal(del: any, val: any) {
  this.selectedNotice = val;
  const modalOptions: NgbModalOptions = {
    backdrop: 'static',
    centered: true 
  };

  this.modalService.open(del, modalOptions);
}
deleteNotice() {
  let NoticeDelete = {
    
    "noticeId": this.selectedNotice.noticeId,
    "noticeTitle": this.selectedNotice.noticeTitle,
    "description": this.selectedNotice.description,
    "category": this.selectedNotice.category,
    "departmentName": this.selectedNotice.departmentName,
    "createdBy":  this.selectedNotice.createdBy,
    "status": "disable",
   
  }
  this.announcement.updateNotice(NoticeDelete).subscribe({
    next: (res) => {
       this.getAdminData();
      this.toastr.success(res.message);

    },
    error: console.log,
  });
  this.closeModal();
}

closeModal() {
  // this.userForm.control.get('username').markAsTouched();
this.modalService.dismissAll();
}

//  public isNoticeEnabled:any;
 status:any="enable";


statusActiveDeactive(card:any){
//  this.status = !this.status;
this.showSpinner_=true;
this.selectedNotice =  card
  let  noticeStatus =
  {

  "noticeId": this.selectedNotice.noticeId,
  "noticeTitle": this.selectedNotice.noticeTitle,
  "description": this.selectedNotice.description,
  "category": this.selectedNotice.category,
  "departmentName": this.selectedNotice.departmentName,
  "createdBy":  this.selectedNotice.createdBy,
  "noticeStartDate":this.selectedNotice.noticeStartDate,
  "noticeEndDate":this.selectedNotice.noticeEndDate,
  "noticeCreatedDate":this.selectedNotice.noticeCreatedDate,
  "images_url":this.selectedNotice.images_url,
  "important":this.selectedNotice.important,
  "status": this.selectedNotice.status === "enable" ? "disable" : "enable",
  "noticeBackground": this.selectedNotice.noticeBackground,
  "timeDuration": this.selectedNotice.timeDuration,
  }

  // this.announcement.checkStatus(this.isNoticeEnabled).subscribe(
    this.announcement.checkStatus(noticeStatus).subscribe(
     (response:any) =>{
      this.showSpinner_=false;
      this.toastr.success('Notice Updated Successfully!');
      this.getAdminNotices(this.username)
      // this.getScheduleNotices(this.username)
     },
     (error:any) =>{
    this.showSpinner_=false;
    this.toastr.error(error.message);
      console.error("erros print", error)
     }
  );
  
    }
    
  
    getData(){
      this.currentPage=1;
      this.getAdminNotices(this.username);
      if(this.role==='SuperAdmin'){
        this.getScheduleNoticesAlln();
      }
      else{
        this.getScheduleNotices(this.username);
        
      }
    }
    onCheckboxClick(event:any) {
      if (event.target.checked) {
        this.getScheduleNotices(this.username);
      } else {
        this.getScheduleNoticesAlln();

      }
    }
  
  }
