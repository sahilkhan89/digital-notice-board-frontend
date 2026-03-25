import { Component, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { ModalComponent } from 'src/app/modal/modal.component';
import { DomSanitizer } from '@angular/platform-browser';
import { inject, TemplateRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { darkArray } from 'src/app/theme';
import { lightArray } from 'src/app/theme';
@Component({
  selector: 'app-sports',
  templateUrl: './sports.component.html',
  styleUrls: ['./sports.component.scss'],
})
export class SportsComponent {
  showPage: boolean = false;
  showError :boolean = false;
  showSpinner: boolean = false;
  isSelected: any;
  card: any;
  html: any;
  allImages : any;
  backgroundImageId:any;
  backgroundImage:any;
  Color ='';
  Color2 ='';
  showNoData: boolean = false;
  categoryFilter: 
  { label: string, value: string }[] = [
   { label: 'Iteg', value: 'Iteg' },
   { label: 'Meg', value: 'Meg' },
   { label: 'Beg', value: 'Beg' },
  //  { label: 'Account', value: 'Account' },
  
 ];
  selectedNotice: any;
  constructor(
    private router: Router,
    private toastr: ToastrService,
    public auth: AuthService,
    private announcement: AnnouncementService,
    private modalService: NgbModal,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.getNotice();
  }

  // openUserEmailModal(): void {
  //   const modalOptions: NgbModalOptions = {
  //     backdrop: 'static',
  //     centered: true
  //   };
  //   const modalRef = this.modalService.open(ModalComponent, modalOptions);
  // }

  noticesData: any[] = [];
  currentPage = 1;
  itemsPerPage: number = 12;
  totalCount: number = 0;
  id: any;
  dataIsAvailable: boolean = false;
  skeleton:any[]=[1,2,3,4,5,6,7,8,9];
  getNotice() {
    this.showSpinner = true;
    this.announcement.getSports(this.currentPage - 1, this.itemsPerPage).subscribe(
      (data) => {
        this.noticesData = data.data;
        if (this.noticesData.length === 0) {
          this.showNoData = true;
        }
        this.totalCount = data.count;
        this.showSpinner = false;
        this.id = data.noticeId;
        this.dataIsAvailable=true;
      this.showPage = true;

        console.log(data);
      },
      (error) => {
        this.showError=true;
        console.log(error);
        this.showSpinner = false;
        }
    );
  }
  convertHtml(desc: any, limit: number) {
    if (desc?.length > limit) {
      return desc.substring(0, limit) + '...';
    }
    let rawHtml = desc;
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  convertHtml1(desc: any) {
    let rawHtml = desc;
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  selectedCard: boolean = false;

  selectItem(card: any, content: TemplateRef<any>): void {
    this.selectedCard = card;
    this.id = card.noticeId;
    this.allImages = card.images_url;
    const darkItem = darkArray.find(item => item.id === card.noticeBackground);
    const lightItem = lightArray.find(item => item.id === card.noticeBackground);
    this.backgroundImage = darkItem ? darkItem.img : (lightItem?.img || '');

    this.Color = card.noticeBackground && darkArray.some(item => item.id === card.noticeBackground) ? 'white' : 'black';
    this.Color2 = card.noticeBackground && darkArray.some(item => item.id === card.noticeBackground) ? 'white' : '#4B49AC';
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      size : 'xl'
    };
    this.modalService.open(content, modalOptions);
  }
  changePage(event: number) {
    this.currentPage = event;
    console.log(this.currentPage);

    this.getNotice();
  }

  openDeleteModal(del: any, val: any) {
    console.log(val);
    this.selectedNotice = val;
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',
      centered: true
    };
    this.modalService.open(del, modalOptions);
  }
  deleteNotice() {
    console.log('this.selectedNotice', this.selectedNotice);
    let NoticeDelete = {
      noticeId: this.selectedNotice.noticeId,
      noticeTitle: this.selectedNotice.noticeTitle,
      description: this.selectedNotice.description,
      category: this.selectedNotice.category,
      departmentName: this.selectedNotice.departmentName,
      // "noticeStartDate": "string",
      // "noticeEndDate": "string",
      // "noticeCreatedDate": "2023-11-23T09:04:23.343+00:00",
      createdBy: this.selectedNotice.createdBy,
      status: 'disable',
    };
    this.announcement.updateNotice(NoticeDelete).subscribe({
      next: (res) => {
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

  categories: any;

  public buildUrl() {
      const department = this.selectedDepartments.length === 0 ? null : this.selectedDepartments.join('&department=');
      let url = '';
      if (department !== null) {
        url += `${url.length > 0 ? '&' : ''}department=${department}`;
      }
    
      return url;
    }  
    //  }
    selectedDepartments: any[] = [];
    getDataByFilter() {
  
      const url = this.buildUrl();
  
      this.announcement.filterByDepartmentsS(url,this.currentPage - 1, this.itemsPerPage).subscribe(
  
        (response: any) => {
          this.noticesData = response.data;
          this.totalCount = response.count
          if (this.noticesData.length === 0) {
            this.showNoData = true
          }
          else {
            this.showNoData = false;
          }
          console.log('API Rersponse:', response);
        },
        (error: any) => {
          console.error('API Error:', error);
        }
      );
    }
  addCategory(event:any){
    this.categoryFilter.push(event.value)
    this.getDataByFilter();
  }
  removeCategory(event:any){
    const index = this.categoryFilter.indexOf(event.value);
    this.categoryFilter.splice(index, 1);
    this.getDataByFilter();
  }
  onClearCategories(){
    this.getNotice();
  }
}
