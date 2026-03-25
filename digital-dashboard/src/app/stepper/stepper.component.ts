import { Component, ViewChild, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@auth0/auth0-angular';
import { AnnouncementService } from '../services/announcement.service';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { darkArray } from 'src/app/theme';
import { lightArray } from 'src/app/theme';
interface DataItem {
  id: number;
  value: string;
  label: string;
  img: string;
}

@Component({
  selector: 'app-stepper',
  templateUrl: './stepper.component.html',
  styleUrls: ['./stepper.component.scss'],

})
export class StepperComponent {
  isNextButtonDisabled: boolean = true;
  // uploadImages:boolean=true;
  announcementType: any;
  card: any;
  static classList: any;
  selectedType: any = '';
  role: any;
  lightArray = lightArray;
  darkArray = darkArray;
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
  @ViewChild('stepper') private myStepper: any;
  showSpinner: boolean = false;
  // static classList: any;
  // parentData: string = 'Notice is being created';
  [x: string]: any;
  templateForm!: FormGroup;
  fieldInfo: any = '';
  submitted: boolean = false;
  showForm: boolean = false;
  uploadImages: boolean = false;
  previewVal: any;
  showPreview: boolean = false;
  type: any
  isImportant: boolean = false;
  AllDepartment: boolean = false;
  html: any;
  isPreviewStepDisabled = true;
  templatesArray: any[] = [
    {
      fields: {
        title: 'one',
        description: true,
        category: true,
        start: true,
        end: true,
        // isImportant:false
      },
      fieldsInfo: [
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'category', label: 'Select Category', type: 'select' },
        { key: 'start', label: 'Start Date', type: 'datetime-local' },
        { key: 'end', label: 'End Date', type: 'datetime-local' },
        // { key: 'isImportant', label: 'Important Notice', type:'checkbox' },
      ],
      selected: false,
      bg: 'assets/blank.png',
    },
     {
       fields: {
        title: 'two',
    //     description: true,
        category: true,
        start: true,
        end: true,
    //     // isImportant:false

       },
       fieldsInfo: [
        { key: 'title', label: 'Title', type: 'text' },
        //  { key: 'image', label: 'Upload Image', type: 'file' }, 
    //     { key: 'description', label: 'Description', type: 'ckeditor' },
        { key: 'category', label: 'Select Category', type: 'select' },
        { key: 'start', label: 'Start Date', type: 'datetime-local' },
        { key: 'end', label: 'End Date', type: 'datetime-local' },
        // { key: 'isImportant', label: 'Important Notice', type:'checkbox' },       
      ],
      selected: false,
      bg: 'assets/poster1.png',
     },

    {
      fields: {
        title: 'three',
        description: true,
        category: true,
        start: true,
        end: true,
        // isImportant:false
      },
      fieldsInfo: [
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'description', label: 'Description', type: 'ckeditor' },
        { key: 'category', label: 'Select Category', type: 'select' },
        { key: 'start', label: 'Start Date', type: 'datetime-local' },
        { key: 'end', label: 'End Date', type: 'datetime-local' },
        // { key: 'isImportant', label: 'Important Notice', type:'checkbox' },
      ],
      selected: false,
      bg: 'assets/poster2.png',
    },
  ];
  selectedTemplate: any;
  currentDate: any = new Date();
  endDate: any = new Date();
  base64Images: any[] = [];
  files: File[] = [];
  fileArray: any
  constructor(private toastr: ToastrService, private auth: AuthService, public fb: FormBuilder, private router: Router, private announcementService: AnnouncementService, private sanitizer: DomSanitizer, private route: ActivatedRoute) { }
  @Input() title: string = '';
  @Output() cardSelected = new EventEmitter<boolean>();
  @Output() buttonClicked = new EventEmitter<void>();
  hideHeading = false;
  selected: boolean = false;
  isVisible: boolean = true;
  showFirstSet = false;
  showButton = true;
  showSelectUi: boolean = true
  showStepper: boolean = false
  originalStartDate: any;
  
  dataItems2: DataItem[] = [
    { id: 1, value: 'Excellence_Group', img: 'assets/department.png', label: 'Excellence Group' },
    { id: 2, value: 'Accounts', img: 'assets/account2.png', label: 'Accounts' },
  ];
  dataItems: DataItem[] = [
    { id: 1, value: 'Iteg', label: 'ITEG', img: 'assets/itegvector.png' },
    { id: 2, value: 'Meg', label: 'MEG', img: 'assets/megvector.png' },
    { id: 3, value: 'Beg', label: 'BEG', img: 'assets/begvector.png' },
  ];

  dataItems1: DataItem[] = [
    // { id: 1, value: 'Accounts', img: 'assets/account2.png', label: 'Accounts' },
    { id: 2, value: 'Guest', img: 'assets/Guest.png', label: 'Guest' },
    { id: 3, value: 'Sports', img: 'assets/chess.png', label: 'Sports' },
    { id: 4, value: 'Events', img: 'assets/event.png', label: 'Events' },
  ];
  selectedCard: any = '';
  selectCardType: any = '';

  ngOnInit(): void {
    this.role = this.announcementService.getUserRole()
    // this.route.params.subscribe(params => {
    //   this.type = params['type'];
    //   console.log('this.type',this.type)
    // })
    if (this.role === 'Admin') {
      this.showStepper = true
      this.auth.user$.subscribe(
        user => {
          let notice = {
            'userName': user?.email
          };
          this.announcementService.getAdminByEmail(notice).subscribe(
            (adminData) => {
              this.selectedType = adminData.departmentName
            }
          )
        },
        error=>{
          console.log(error);
          
        }
      )}
      this.currentDate = this.formatTime(this.currentDate);
      this.endDate = this.formatDate(this.endDate);
    //==========================

    this.originalStartDate = this.currentDate;

  }
  nextCard() {
    if (this.selectedCard === 'Excellence_Group') {
      this.showFirstCards();
    } else if (this.selectedCard === 'Accounts') {
      this.showSelectUi = false
      this.showStepper = true
      this.isNextButtonDisabled = true;
      // this.selectedType = ''
    }
    this.showButton = false;
    this.hideHeading = true;
  }
  nextCard1() {
    this.showSelectUi = false
    this.showStepper = true
  }
  showFirstCards(): void {
    this.showFirstSet = true;
    this.buttonClicked.emit();
    this.isVisible = false;
  }

  isCardClicked = false;
  selectCard(card: DataItem): void {
    this.selectedCard = card.value;
    this.selectedType = 'Accounts'

  }

  selectType(type: DataItem): void {
    this.selectedType = type.value;
    this.isNextButtonDisabled = false;
    
  }
  goBack() {
    this.showFirstSet = false;
    this.hideHeading = false;
    this.showButton = true;
    this.isVisible = true;
    this.base64Images = []
    this.files = [];
    this.fileArray = [];
    this.selectedCardIndex = null

  }
  fillForm() {
    this.base64Images = []
    this.files = [];
    this.fileArray = [];
    // this.selectedCardIndex = null
  }
  hideStepper() {
    this.showStepper = false;
    this.showSelectUi = true
    if (this.selectedType === 'Accounts') {
      this.hideHeading = false;
      this.showButton = true;
      this.selectedCardIndex = null

    }
    
    else {
      console.log('going back')
      this.showFirstSet = true;
      console.log('%c [ this.showFirstSet ]-228', 'font-size:13px; background:pink; color:#bf2c9f;', this.showFirstSet)
      // this.hideHeading = true;
      // this.showButton = true;
      // this.isVisible = true;
    }
  }
  // formatDate(date: any) {
  //   const inputDate = new Date(date.setDate(new Date().getDate() + 10));
  //   const year = inputDate.getFullYear();
  //   const month = (inputDate.getMonth() + 1).toString().padStart(2, '0');
  //   const day = inputDate.getDate().toString().padStart(2, '0');
  //   return `${year}-${month}-${day}`;
  // }
  // formatTime(date: Date): string {
  //   const inputDate = new Date(date.setTime(date.getTime())); // Add 10 days
  //  const year = inputDate.getFullYear();
  //  const month = (inputDate.getMonth() + 1).toString().padStart(2, '0');
  //  const day = inputDate.getDate().toString().padStart(2, '0');
  //  const hours = inputDate.getHours().toString().padStart(2, '0');
  //  const minutes = inputDate.getMinutes().toString().padStart(2, '0');
  //  const seconds = inputDate.getSeconds().toString().padStart(2, '0');
   
  //  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  //  }
  formatTime(date: any) {
    const inputDate = new Date(date.setTime(date.getTime())); // Add 10 days
    const year = inputDate.getFullYear();
    const month = (inputDate.getMonth() + 1).toString().padStart(2, '0');
    const day = inputDate.getDate().toString().padStart(2, '0');
    const hours = inputDate.getHours().toString().padStart(2, '0');
    const minutes = inputDate.getMinutes().toString().padStart(2, '0');
    const seconds = inputDate.getSeconds().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }
  //  formatDate(date: any) {
  //      const currentDate = new Date();
  //      const inputDate = new Date(date.setTime(date.getTime() + 10 * 24 * 60 * 60 * 1000)); // Add 10 days
  //      const year = inputDate.getFullYear();
  //      const month = (inputDate.getMonth() + 1).toString().padStart(2, '0');
  //      const day = inputDate.getDate().toString().padStart(2, '0');
  //      const hours = inputDate.getHours().toString().padStart(2, '0');
  //      const minutes = inputDate.getMinutes().toString().padStart(2, '0');
  //      const seconds = inputDate.getSeconds().toString().padStart(2, '0');
    
  //      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  //  }
  formatDate(date: any) {
    // const currentDate = new Date();
    const inputDate = new Date(date.setTime(date.getTime() + 10 * 24 * 60 * 60 * 1000)); // Add 10 days
    const year = inputDate.getFullYear();
    const month = (inputDate.getMonth() + 1).toString().padStart(2, '0');
    const day = inputDate.getDate().toString().padStart(2, '0');
    const hours = inputDate.getHours().toString().padStart(2, '0');
    const minutes = inputDate.getMinutes().toString().padStart(2, '0');
    const seconds = inputDate.getSeconds().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  previewImg: any;
  selectTemplate(temp: any) {
    this.submitted = false
    this.uploadImages = true
    this.selectedTemplate = temp;

  }
  

  // onSelect() {
  //   this.showForm = true
  //   this.isImportant = false
  //   this.AllDepartment = false
  // //  this.selectedTemplate=false ;
  //   const formControls: any = {};
  //   let key = Object.keys(this.selectedTemplate.fields);
  //   key.forEach((ele) => {
  //     formControls[ele] = [null, Validators.required];
  //   });
  //   this.templateForm = this.fb.group(formControls);
  //   this.fieldInfo = this.selectedTemplate.fieldsInfo;
  // }
  //===========
  onSelect() {

    this.files = [];

    this.submitted = false
    this.uploadImages = true
    this.showForm = true
    this.isImportant = false      
    this.isAllDepartment = false
  //  this.selectedTemplate=false ;
    const formControls: any = {};
    let key = Object.keys(this.selectedTemplate.fields);
    key.forEach((ele) => {
      if (ele === 'title') {
        formControls[ele] = ['', [Validators.required, Validators.maxLength(40), Validators.minLength(5)],];
      } else if (ele === 'description') {
        formControls[ele] = ['', [Validators.required, Validators.minLength(100)],];
      } else if (ele === 'ckeditor') {
        formControls[ele] = [ '', [ Validators.required, Validators.minLength(100)],];
      } 
      else if (ele === 'start') {
        formControls[ele] =  ['', [Validators.required, this.validateStartDate.bind(this)],];
      }
      else if (ele === 'end') {
        formControls[ele] = ['', [Validators.required, this.validateEndDate.bind(this)],];
      }

      else {
        formControls[ele] = ['', Validators.required];
      }

    });
    this.templateForm = this.fb.group(formControls);
    this.fieldInfo = this.selectedTemplate.fieldsInfo;
    console.log(this.selectedType);

  }
  
  //====================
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
  
  validateEndDate(control: { value: string | number | Date; }) {
    if (!control.value) {
      return null;
    }
  
    const selectedDate = new Date(control.value);
    if (isNaN(selectedDate.getTime())) {
      return { 'invalidEndDate': true };
    }
  
    const currentDate = new Date();
    const startDate = this.templateForm.get('start')?.value; 
    const endDate = this.templateForm.get('end')?.value;     
  
    if (endDate && (endDate < currentDate || endDate < startDate)) {
      return { 'invalidEndDate': true };
    }
  
    return null;
  }
  
  //==================
  importantValue(event: any) {
    this.isImportant = event.target.checked;
  }
  DepartmentValue(event: any) {
    this.AllDepartment = event.target.checked;
  }
  data: any;
  formDataValue: string = '';
  submitForm(stepper: any) {
    this.submitted = true
    this.showPreview = true
    this.previewVal = this.templateForm.value
    isImportant: this.isImportant
    isAllDepartment:this.isAllDepartment
   console.log(this.data);
   
    console.log('templateForm', this.templateForm.value);
    if (this.templateForm.valid) {
      stepper.next();
    };

    let rawHtml = this.previewVal.description
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
  }
  isAllDepartment: boolean = false;
  selectedDepartment: string = '';
  public allDepartment(event: any) {
    this.isAllDepartment = event.target.checked;

    // if (this.isAllDepartment) {
    //   this.selectedDepartment = this.type;
    // }
    if(this.isAllDepartment){
      this.selectedDepartment='All'
    }
    else{
      this.selectedDepartment = this.selectedType;
    }
  }

  finishStepper() {
    let startDate = new Date(this.templateForm.value.start).toISOString();
    let  endDate = new Date(this.templateForm.value.end).toISOString();
  console.log("Orignal Start Date",this.originalStartDate);
    const startDateChanged = this.originalStartDate !== this.templateForm.value.start;
    let department = this.selectedCard === 'Accounts' ? 'Accounts' : this.selectedType
    if (this.isImportant === true) {
      this.data = 'true';
    }
    else {
      this.data = 'false';
    }
    
    this.auth.user$.subscribe(
      user => {
        let notice = {
          "noticeTitle": this.templateForm.value.title,
          "description": this.templateForm.value.description,
          "category": this.templateForm.value.category,
          "departmentName": this.isAllDepartment?this.selectedDepartment:department,
          "noticeStartDate": startDate,
          "noticeEndDate": endDate,
          "images_url": this.base64Images.length > 0 ? this.base64Images : null,
          "createdBy": user?.email,
          "status": startDateChanged ? 'draft' : 'enable',
          "important":this.data,
          "noticeBackground": this.selectedId !== '' ? this.selectedId : '',
          "timeDuration":5000
        };
        if (startDateChanged) {
          this.originalStartDate = this.templateForm.value.start;
        }
        this.showSpinner = true;
        console.log("Type value:", this.type);
        console.log(notice);
        this.announcementService.addNotice(notice).subscribe(
          (data: any) => {
            // this.selectedCardIndex = null
            // this.showSpinner = false;
            // this.selectedTemplate = null
            // this.myStepper.selectedIndex = 0;
            // this.templateForm.reset();
            this.router.navigate(['/all-notice'])
            this.toastr.success(data.message, `${this.selectedType} Notice`);
          },
          (error: any) => {
            console.log(error);
            this.showSpinner = false;
            this.toastr.error(error.message, `${this.selectedType} Notice`);
          }
        );
      },
      error => {
        console.error('Error fetching user data:', error);
      }
    );
  
    
  }
  selectedCardIndex: number | null = null;
  selectCarded(index: number) {
    this.selectedCardIndex = index;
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
  // navigateToNextStep(stepper: MatStepper) {

  //   if (this.selectedCardIndex !== null) {
  //     this.selectedCardIndex = null;
  //   }
  //   stepper.next();
  // }
  // removeImage(base64Image: string) {
  //   const index = this.base64Images.indexOf(base64Image);
  //   if (index !== -1) {
  //     this.base64Images.splice(index, 1);
  //   }
  // }
  removeFile(index: number): void {
    if (index >= 0 && index < this.files.length) {
      this.files.splice(index, 1);
      this.base64Images.splice(index, 1);
    }
  }


  selectedImage: string = ''; 
  selectedId:string ='';
  setBackgroundImage(image: string,id:string) {
    this.selectedImage = image;
    this.selectedId = id;
  }
  getTextColor(): string {
   
    return this.selectedId && darkArray.some(item => item.id === this.selectedId) ? 'white' : 'black';
  }
  
}




