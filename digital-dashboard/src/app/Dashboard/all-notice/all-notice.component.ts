import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { ModalComponent } from 'src/app/modal/modal.component';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { DomSanitizer } from '@angular/platform-browser';
import { inject, TemplateRef } from '@angular/core';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { NgbCarouselConfig } from '@ng-bootstrap/ng-bootstrap';
import { darkArray } from 'src/app/theme';
import { lightArray } from 'src/app/theme';
import {
  FormBuilder,
} from '@angular/forms';
import {
  ModalDismissReasons,
} from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-all-notice',
  templateUrl: './all-notice.component.html',
  styleUrls: ['./all-notice.component.scss']
})
export class AllNoticeComponent {
  faSearch = faSearch;
  showError :boolean = false;
  searchText: string = ''
  @Output() cardClicked = new EventEmitter<void>();
  private modalService = inject(NgbModal);
  showSpinner: boolean = false;
  isSelected: any;
  card: any;
  html: any;
  selectedNotice: any;
  showPage: boolean = false;
  showNoData: boolean=false;
  userEmail: string | undefined;
  base64Images: any;
  image: any;
  allImages: any;
  disableExcllnce: boolean = true;
  disableAccount: boolean = true;
  backgroundImageId:any;
  backgroundImage:any;
  Color ='';
  Color2 ='';
  selectedCategories: any[] = [];
  desc: any;

  constructor(config: NgbCarouselConfig,  private router: Router,private toastr: ToastrService,private formBuilder: FormBuilder, private http: HttpClient, public auth: AuthService, private announcement: AnnouncementService, private sanitizer: DomSanitizer) {
    config.interval = 3000; 
    config.wrap = true;
    config.keyboard = false;
  }


  ngOnInit(): void {
    this.MyForm = this.formBuilder.group({
      checkbox1: [],
      checkbox2: [],
      checkbox3: [],
      checkbox4: [],
      checkbox5: [],
      checkbox6: [],
      ngSelect1: [],
      ngSelect2: [],
      ngSelect3:[]
    });
    this.auth.user$.subscribe((user)=>{
      this.userEmail = user?.email
    })
    // setTimeout(() => {
    //   this.openUserEmailModal();
    // }, 600);
    this.announcement.getAdmine().subscribe(
      (data)=>{
        this.options = data.data  
    })
    this.getNotice();
    this.MyForm.get('ngSelect1')?.disable();
    this.MyForm.get('ngSelect2')?.disable();
  }

  findAllAdmin(){
    this.announcement.getAdmine().subscribe(
      (data)=>{
        this.options = data.data  
    })
  }


 

  search(event: any) {
    this.searchText = event.target.value
    if(this.searchText === ''){
      this.getNotice()
    }
  }
  searchValue(searchValue: any) {
    this.currentPage=1
    this.showSpinner = true;
    this.announcement.searching(searchValue).subscribe(
      (data) => {
    this.showSpinner = false;
        this.noticesData = data.data
        this.totalCount = data.count
        if(this.noticesData.length === 0){
          this.showNoData = true
        }
        else{
          this.showNoData=false;
        }
      },
      (error) => {
    this.showSpinner = false;
      }
    );
  }
 

  
// openUserEmailModal(): void {
//     const modalRef = this.modalService.open(ModalComponent, { centered: true });
//   }
  noticesData: any[] = [];
  skeleton:any[]=[1,2,3,4,5,6,7,8,9]
  currentPage = 1;
  itemsPerPage: number = 12;
  totalCount: number = 0
  id: any;
  dataIsAvailable: boolean = false; 
  getNotice() {
    this.showSpinner = true;
    this.announcement.getAllNoticeBypage(this.currentPage - 1, this.itemsPerPage).subscribe(
      (data: any) => {
        this.showSpinner = false;
        this.totalCount = data.count;
       this.noticesData = data.data;
      //  if (data.images && Object.keys(data.images).length > 0) {
      //   this.base64Images = data.images;
      // } else {
      //   this.base64Images = {};
      // }
        if(this.noticesData.length === 0){
          this.showNoData=true;
        }
        else{
          this.showNoData=false;
        }
  
        this.id = data.noticeId;
        this.dataIsAvailable=true
      },
      (error) => {
        this.showError = true;
        this.showSpinner = false;
        }
    );
  }

  
  stopPropagation($event: Event){
    event?.stopPropagation();

  }
  changesMade: boolean = false;
  public isFilterApplied: boolean = false;

  resetAndDismissModal()
  {
     if  (!this.isFilterApplied) {
   this.MyForm.reset();
  this.departmentArray = []
   this.selectedCategories = []
   this.valueArray=[]
   this.userNameArray=[]
   this.emailArray=[]
     }



  this.valueArray=[]
  this.userNameArray=[]
  this.emailArray=[]
  // this.MyForm.reset();
  this.MyForm.get('ngSelect1')?.disable();
  this.MyForm.get('ngSelect2')?.disable();
  this.modalService.dismissAll();

  }


  cancelModal(){
    
    this.isFilterApplied = false;
    this.modalService.dismissAll();
    this.MyForm.reset(); 
    this.getNotice();
  }

  convertHtml(desc: any, limit: number) {
    if (desc?.length > limit) {
      return desc.substring(0, limit) + '...';
    }
    let rawHtml = desc
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  convertHtml1(desc: any) {

    let rawHtml = desc
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  selectedCard: boolean = false;
 
  selectItem(card: any, content1: TemplateRef<any>): void {
    console.log('%c [ card ]-183', 'font-size:13px; background:pink; color:#bf2c9f;', card)
    this.selectedCard = card;
    this.desc = card.description
    console.log('%c [ this.selectedCard ]-215', 'font-size:13px; background:pink; color:#bf2c9f;', this.selectedCard)
    this.allImages = card.images_url;

    const darkItem = darkArray.find(item => item.id === card.noticeBackground);
    const lightItem = lightArray.find(item => item.id === card.noticeBackground);
    this.backgroundImage = darkItem ? darkItem.img : (lightItem?.img || '');

    this.Color = card.noticeBackground && darkArray.some(item => item.id === card.noticeBackground) ? 'white' : 'black';
    this.Color2 = card.noticeBackground && darkArray.some(item => item.id === card.noticeBackground) ? 'white' : '#4B49AC';

    this.id = card.noticeId;
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      size: 'xl'
    };
    this.modalService.open(content1, modalOptions);
   
  }


  changePage(event: number) {
    this.currentPage = event

      if(this.isFilterApplied){
        this.secondApply();
      }
      else{
        this.isFilterApplied=false
      this.getNotice();

      }

    // }
  }
  closeResult = '';
  MyForm: any;
  valueArray: string[] = [];
  departmentArray: any[] = [];
  activeModal: any;
  checkboxClicked = false;
  checkbox9: any;
  options: any[] = [];
  $envent: any;
  isChecked: any;
  isDropdownOpen = false;
  selectedOptions: any[] = [];
  userNameArray: any[] = [];
  emailArray: any[] = [];
  checkbox8: any;
  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  

onCheckboxChange(event: any) {
  
  this.isChecked = event.target.checked;

    this.isChecked = event.target.checked;
    // this.isChecked=event.target.checked ? 'important' : null;
  }
  handleClick(type: string, parameter: any, event: any): void {
    if (event.target.checked) {
      if (type === 'dept') {
        this.departmentArray.push(parameter);
      } else {
        this.categoryFilter1.push(parameter);
      }
    }
    else {
      if (type === 'dept') {
        let i = this.departmentArray.indexOf(parameter)
        this.departmentArray.splice(i, 1);
      } else {
        let i = this.categoryFilter1.indexOf(parameter)
        this.categoryFilter1.splice(i, 1);
      }
    }
        if (this.MyForm.value.checkbox1 || this.MyForm.value.checkbox2 || this.MyForm.value.checkbox3) {
      this.MyForm.get('ngSelect1')?.enable();
    }
    else {
      this.MyForm.get('ngSelect1')?.disable();
    }

    if(this.MyForm.value.checkbox4){
      this.MyForm.get('ngSelect2')?.enable();
    }
    else{
      this.MyForm.get('ngSelect2')?.disable();
    }

  }
  selectOption(option: any) {

    const index = this.selectedOptions.findIndex((selected: { value: any; }) => selected.value === option.value);

    if (index === -1) {

      this.userNameArray.push(option.userName);
      this.emailArray.push(option.email)
    } else {

      this.userNameArray.splice(index, 1);
      this.emailArray.splice(index, 1);
    }
  }
   getSelectedOptionsText(): string {
    return this.userNameArray.length > 0 ? this.userNameArray.map(function(option) {
      return option;
    }).join(', ') : 'Select Admin';
  }


  addAdmin(event:any){
    this.emailArray.push(event.email)
  }
  removeAdmin(event:any){
    const index = this.emailArray.indexOf(event.email);
    this.emailArray.splice(index, 1);
    // this.Apply();
}
  Apply() {
    this.currentPage = 1
   this.secondApply();
  }

  secondApply(){
    this.isFilterApplied = true;
    const url = this.buildApiUrl();
    this.showSpinner = true;
    this.announcement.addFilter(url,this.currentPage - 1, this.itemsPerPage).subscribe(
  
      (response: any) => {
    this.showSpinner = false;
        this.noticesData=response.data;
        this.totalCount = response.count
        if(this.noticesData.length === 0){
          this.showNoData = true
        }
        else{
          this.showNoData=false;
        }
      },
      (error: any) => {
    this.showSpinner = false;
        console.error('API Error:', error);
      }
    );
  
    this.modalService.dismissAll();

  }
 
  
  private buildApiUrl(): any {
    const department = this.departmentArray.length === 0 ? null : this.departmentArray.join('&department=');
    const categories = this.selectedCategories.length === 0 ? null : this.selectedCategories.join('&categories=');
    const admins = this.emailArray.length === 0 ? null : this.emailArray.join('&admins=');
    // const status: this.isChecked: any;
    const status = this.MyForm.get('checkbox5')?.value ? 'true' : null;

    // const url = `department=${department}&categories=${categories}&admins=${admins}&status=${status}`;

    let url = '';

    if (department !== null) {
        url += `department=${department}`;
    }
    
    if (categories !== null) {
        url += `${url.length > 0 ? '&' : ''}categories=${categories}`;
    }
    
    if (admins !== null) {
        url += `${url.length > 0 ? '&' : ''}admins=${admins}`;
    }
    if (status !== null) {
    url += `${url.length > 0 ? '&' : ''}status=${status}`;
    }
    return url;
  }

  private getCheckedValues(type: string): any {
    this.valueArray = [];

    for (let i = 1; i <= 8; i++) {
      const controlName = `checkbox${i}`;
      const value = this.MyForm.get(controlName)?.value;

      if (value && type === 'dept') {
        this.valueArray.push(value);
      } else if (value && type === 'cat') {
        this.valueArray.push(value);
      }
    }

    return this.valueArray.join('&' + type + '=');
  }

  open(content: TemplateRef<any>) {
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      ariaLabelledBy: 'modal-basic-title'
    };
    this.modalService.open(content,modalOptions)

      .result.then(
        (result) => {
          this.closeResult = `Closed with: ${result}`;

        },
        (reason) => {
          this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;

        }
      );
  }
  private getDismissReason(reason: any): string {
    switch (reason) {
      case ModalDismissReasons.ESC:
        return 'by pressing ESC';

      case ModalDismissReasons.BACKDROP_CLICK:
        return 'by clicking on a backdrop';

      default:
        return `with: ${reason}`;
    }

  } clearArray() {
    this.currentPage=1;
    this.isFilterApplied = false;
    this.departmentArray = []
    this.categoryFilter1 = []
    this.emailArray=[];
    this.userNameArray=[];
    this.modalService.dismissAll();
    this.MyForm.reset();
    this.getNotice();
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
    this.showSpinner = true
    let NoticeDelete = {
      
      "noticeId": this.selectedNotice.noticeId,
      "noticeTitle": this.selectedNotice.noticeTitle,
      "description": this.selectedNotice.description,
      "category": this.selectedNotice.category,
      "departmentName": this.selectedNotice.departmentName,
      // "noticeStartDate": "string",
      // "noticeEndDate": "string",
      // "noticeCreatedDate": "2023-11-23T09:04:23.343+00:00",
      "createdBy":  this.selectedNotice.createdBy,
    // "images_url": this.base64Images,
      "status": "disable",
     
    }
    this.announcement.updateNotice(NoticeDelete).subscribe({
      next: (res) => {
      this.showSpinner = false
        this.getNotice();
        this.toastr.success(res.message);

      },
      error: console.log,
    });
    this.closeModal();
  }

 closeModal() {
 this.modalService.dismissAll();
}

  currentImageIndex = 0;

  showPrevious() {
    this.currentImageIndex = (this.currentImageIndex - 1 + this.allImages.length) % this.allImages.length;
  }

  showNext() {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.allImages.length;
  }
 



categoryFilter1:
    { label: any; value: any; }[] = [
      { label: 'Interview', value: 'Interview' },
      { label: 'Certificate', value: 'Certificate' },
      { label: 'Placement', value: 'Placement' },
      { label: 'Exam', value: 'Exam' },
      { label: 'Result', value: 'Result' },
      { label: 'Attendance', value: 'Attendance' },
      { label: 'Sports', value: 'Sports' },
      { label: 'Events', value: 'Event' },
      { label: 'Guest', value: 'Guest' },
      { label: 'Holiday', value: 'Holiday' },
      { label: 'Other', value: 'Other' },
    ];

  addCategory(event: any) {
    this.selectedCategories.push(event.value)
    // this.getDataByFilter();
  }
  removeCategory(event: any,controlName: string) {
    const removedCategory = event.value;


    if (this.MyForm.get(controlName)) {
      const selectedCategories = this.MyForm.get(controlName).value;
      const index = selectedCategories.indexOf(removedCategory);

      if (index !== -1) {
        selectedCategories.splice(index, 1);
      }

      // Update the form control value
      this.MyForm.get(controlName).setValue(selectedCategories);
    }
  
    // this.getDataByFilter();
  }
  onClearCategories(){
    this.selectedCategories=[];
    this.Apply();

  }
  onClearAdmin(){
    this.emailArray=[];
    this.userNameArray=[];
    this.Apply();
  }

  categoryFilter2: 
  { label: string, value: string }[] = [
   { label: 'Scholarship', value: 'Scholarship' },
   { label: 'Document', value: 'Document' },
   { label: 'Noc', value: 'Noc' },
   { label: 'Enrollment_Form', value: 'Enrollment_Form' },
  
 ];

//  addCategorys(event:any){
//   this.categoryFilter1.push(event.value)
//    this.Apply();
// }
// removeCategorys(event:any){
//   const index = this.categoryFilter1.indexOf(event.value);
//   this.categoryFilter1.splice(index, 1);
//   this.Apply();

// }
public isAllCommonNotice:any ;
public importantValues(event:any){
  this.isAllCommonNotice = event.target.checked;

  if (this.isAllCommonNotice) {
    this.isAllCommonNotice = this.departmentArray;
  }
}





}

