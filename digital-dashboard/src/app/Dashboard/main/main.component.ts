import { Component, OnInit, TemplateRef,Inject, NgZone, PLATFORM_ID} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { faHome, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '@auth0/auth0-angular';
import { LoginService } from 'src/app/services/login.service';
import { Router } from '@angular/router';
import {  Validators, FormBuilder } from '@angular/forms';
import { ModalDismissReasons, NgbModal, NgbOffcanvas,NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { faUserCheck } from '@fortawesome/free-solid-svg-icons';
import { SharedService } from 'src/app/shared.service';
import { faToggleOn } from '@fortawesome/free-solid-svg-icons';
// amCharts imports
import * as am5 from '@amcharts/amcharts5';
import * as am5xy from '@amcharts/amcharts5/xy';
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated';
import * as am5percent from "@amcharts/amcharts5/percent";
import { DomSanitizer } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { NONE_TYPE } from '@angular/compiler';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent  {
  private root!: am5.Root;
  content: any;
  faHome = faHome;
  faUserPlus = faUserPlus;
  faUserCheck = faUserCheck;
  faToggleOn = faToggleOn;
  active: any;
  LoginService: any;
  myForm: any;
  modalOpened: boolean = false;
  selectedMenu: any;
  role: string = '';
  carouselInterval = 1000;
  mainComponentWidth: number = 92; 
  adminDetails: any;
  noticesData: any[] = [];
  IsAuthenticate: boolean=false;
  html: any;
  showDiv = true;
  showSpinner: boolean = false;
  selectedNotice:any;
  modalForm:any;
  userForm: any;
  submitted: boolean = false;
  showUpdate:boolean=true;
  showUpdate1:boolean=false;
  notice_count: any;
  countData: any;
category: any;
  showSkeleton: boolean = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone,private toastr: ToastrService,public auth: AuthService, private loginService: LoginService, private router: Router, private modalService: NgbModal, private fb: FormBuilder, private announcement: AnnouncementService, private offcanvasService: NgbOffcanvas, public sharedService: SharedService,private http:HttpClient,private sanitizer:DomSanitizer,) {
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
  browserOnly(f: () => void) {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => {
        f();
      });
    }
  }
  sevenDaysDeptCount(){
    this.showSkeleton = true
    this.announcement.getDaysDeptCount().subscribe(
      (res: any) => {
        this.showSkeleton = false
            // // Chart code goes in here
    this.browserOnly(() => {
      let root = am5.Root.new("chartdiv");
      root.setThemes([am5themes_Animated.new(root)]);

      let chart = root.container.children.push(
        am5xy.XYChart.new(root, {
          panY: false,
          layout: root.verticalLayout, 
        })
      );

      let data = res.map((item:any)=> {
        return {
          category: item.DAY,
          value1: item.ITEG,
          value2: item.MEG,
          value3: item.BEG,
          value4: item.Account
        };
      });
      // Create Y-axis
      let yAxis = chart.yAxes.push(
        am5xy.ValueAxis.new(root, {
          renderer: am5xy.AxisRendererY.new(root, {})
        })
      );

      // Create X-Axis
      let xAxis = chart.xAxes.push(
        am5xy.CategoryAxis.new(root, {
          renderer: am5xy.AxisRendererX.new(root, {}),
          categoryField: "category"
        })
      );
      xAxis.data.setAll(data);

      // Create series
      let series1 = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "ITEG",
          xAxis: xAxis,
          yAxis: yAxis,
          valueYField: "value1",
          categoryXField:"category",
         
        })
      );   
      series1.data.setAll(data);
      series1.columns.template.setAll({
        tooltipText: "{name}:{value1}"
      });

      let series2 = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "MEG",
          xAxis: xAxis,
          yAxis: yAxis,
          valueYField: "value2",
          categoryXField: "category",
          
        })
      );
      series2.data.setAll(data);
      series2.columns.template.setAll({
        tooltipText: "{name}:{value2}"
      });

      let series3 = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "BEG",
          xAxis: xAxis,
          yAxis: yAxis,
          valueYField: "value3",
          categoryXField: "category", 
         
        })
      );
      series3.data.setAll(data);
      series3.columns.template.setAll({
        tooltipText: "{name}:{value3}"
      });
      let series4 = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "Account",
          xAxis: xAxis,
          yAxis: yAxis,
          valueYField: "value4",
          categoryXField: "category",
        
        })
      );
      series4.data.setAll(data);
      series4.columns.template.setAll({
        tooltipText: "{name}: {value4}"
      });
      // Add legend
      let legend = chart.children.push(am5.Legend.new(root, {}));
      legend.data.setAll(chart.series.values);

      // Add cursor
      
      this.root = root;
      let scrollbar = am5.Scrollbar.new(root, {
        orientation: "horizontal"
      });
      
      let tooltip = am5.Tooltip.new(root, {});
    });
      },
      (error) => {
        this.showSkeleton = false
        console.error('Error fetching data:', error);
      }
    );
  }
superAdminDeptCount(){
  this.showSkeleton = true
  this.announcement.getDeptCountBySuperAdmin().subscribe(
    (data: any) => {
      data = [
        {
          "departmentName": "Iteg",
          "notice_count": 3
        },
        {
          "departmentName": "Meg",
          "notice_count": 4
        },
        {
          "departmentName": "Beg",
          "notice_count": 1
        },
        {
          "departmentName": "Accounts",
          "notice_count": 2
        },

      ]
//pieChart code
let root = am5.Root.new("pieChartDiv");
let chart = root.container.children.push( 
  am5percent.PieChart.new(root, {
     radius: am5.percent(70),
     innerRadius: am5.percent(60),
      // layout: root.horizontalLayout
  }) 
);

// piechart
// Create series
let series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    valueField: "notice_count",
    categoryField: "departmentName",
     alignLabels: false,
     centerX:am5.percent(5),
     centerY:am5.percent(-10),

     marginLeft:15,
     marginTop:40,
     marginBottom:0
     
  })
);
series.data.setAll(data);
series.labels.template.setAll({
  text: "{category}",
  textType: "circular",
   fontSize: 12,
  
   
});

// Add legend
// add color options 



let legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  marginTop: 0,
  // marginBottom: 15,
  
  // maxWidth: 20,
  layout: am5.GridLayout.new(root, {
    maxColumns: 2,
    fixedWidthGrid: true,
    

  })
}));


legend.data.setAll(series.dataItems);   
    },
    (error) => {
      this.showSkeleton = false
      console.error('Error fetching data:', error);
    })
}
  ngAfterViewInit() {
    this.sevenDaysDeptCount();
    this.superAdminDeptCount()
}

  ngOnDestroy() {
    // Clean up chart when the component is removed
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
    });
  }
//pie chart 

  ngOnInit() {
    this.sharedService.sidebarWidth$.subscribe((width: number) => {
      this.mainComponentWidth = 92 - width;
    });
    this.IsAuthenticate = this.announcement.isUserAuthenticated()
    this.role = this.announcement.getUserRole()
    this.getAdminData();
    this.getNotice();
     
    this.userForm = this.fb.group({
      username: ['',[Validators.required, this.noSpacesValidator,Validators.maxLength(30),Validators.minLength(3)],],
      contact: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      address: ['', [Validators.required, this.noSpacesValidator, Validators.maxLength(50)],]
    });

    this.modalForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      timeDuration:['', Validators.required]
      
    });
  
    this.countCategoryNotice();
    this.countDeptNotice();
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

  images = [944, 1011, 984].map((n) => `https://picsum.photos/id/${n}/900/500`);
  onSearch(query: string) {
  }
  
  openScroll(content: TemplateRef<any>) {
    this.offcanvasService.open(content, { scroll: true });
  }
  isSidebarOpen: boolean = false;
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.sharedService.setSidebarWidth(this.isSidebarOpen ? 15 : 0);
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
  closeResult = '';
  open(content: any) 
  {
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
        // Handle success
      },
      error => {
        console.error('API Error:', error);
        // Handle error
      }
    );
    this.myForm.reset();


  }
    noticeData:any;
    sports:number=0;
    guest:number=0;
    placement:number=0;
    attendance:number=0;
    events:number=0;
    result:number=0;
    exam:number=0;
    scholarship:number=0;
    document:number=0;
    noc:number=0;
    enrollment:number=0;
    other:number=0;
    interview:number=0;
   certificate:number=0;
   holiday:number=0;




  countCategoryNotice(){
   
    this.showSkeleton = true
    this.announcement.getCategoryCount().subscribe(
      (data: any) => {
        this.noticeData = data.data;
        console.log(this.noticeData);

        this.noticeData.forEach((element:any) => {
          if(element.category_name === 'Sports'){
            this.sports = element.notice_count
          }
          if(element.category_name === 'Guest'){
            this.guest = element.notice_count
          }
          if(element.category_name === 'Placement'){
            this.placement = element.notice_count
          }
        
          if(element.category_name === 'Attendance'){
            this.attendance = element.notice_count
          }
          if(element.category_name === 'Event'){
            this.events = element.notice_count
          }
          if(element.category_name === 'Noc'){
            this.noc = element.notice_count
          }
          if(element.category_name === 'Result'){
            this.result = element.notice_count
          }
          if(element.category_name === 'Exam'){
            this.exam = element.notice_count
          }
          if(element.category_name === 'Scholarship'){
            this.scholarship = element.notice_count
          }
          if(element.category_name === 'Interview'){
            this.interview = element.notice_count
          }
          if(element.category_name === 'Other'){
            this.other = element.notice_count
          }
          if(element.category_name === 'Certificate'){
            this.certificate = element.notice_count
          }
          if(element.category_name === 'Holiday'){
            this.holiday = element.notice_count
          }
          if(element.category_name === 'Document'){
            this.document = element.notice_count
          }
          if(element.category_name === 'Enrollment_Form'){
            this.enrollment = element.notice_count
          }
          
         });


      },
      (error) => {
        this.showSkeleton = false
        console.error('Error fetching data:', error);
      }
    );
    }
    noticeDeptData:any;

    
      itegCount: number = 0;
      megCount: number = 0;
      begCount: number = 0;
      accountCount: number = 0;
      noticeDeptDatas:any;

    
countDeptNotice(){
  this.announcement.getDepartmentCount().subscribe(
    (data) => {
      this.noticeDeptDatas=data.data;
       console.log(this.noticeDeptDatas);
       this.noticeDeptDatas.forEach((element:any) => {
        if(element.departmentName === 'Beg'){
          this.begCount = element.notice_count
        }
        if(element.departmentName === 'Meg'){
          this.megCount = element.notice_count
        }
        if(element.departmentName === 'Iteg'){
          this.itegCount = element.notice_count
        }
        if(element.departmentName === 'Accounts'){
          this.accountCount = element.notice_count
        }
      });
      // this.itegCount = data.data.Iteg || 0;
      // this.megCount = data.data.Meg || 0;
      // this.begCount = data.data.Beg || 0;
      // this.accountCount = data.data.Accounts || 0;
      
      
    },
    (error) => {
      console.error('Error fetching notice counts', error);
    }
  );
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
  openFullscreen(content: TemplateRef<any>) {
		this.modalService.open(content, { fullscreen: true });
	}
  getNotice() {
    this.showSpinner = true;
    this.announcement.getAllNotic().subscribe(
      (data) => {
        this.showSpinner = false;
            this.noticesData = data.data;
           
      },
      (error) => {
      }
    );
  }
  convertHtml(desc:any, limit: number){
    if (desc?.length > limit) {
      return desc.substring(0, limit) + '...';
    }
    let rawHtml = desc
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  
  openEditNotice( card:any){
    this.showUpdate1=true;
    this.showUpdate=false;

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
       startDate:this.formatDateForInput(new Date(this.selectedNotice.noticeStartDate)),
       endDate:this.formatDateForInput(new Date(this.selectedNotice.noticeEndDate)),
       timeDuration:this.selectedNotice.timeDuration
     });
     console.log('%c [ this.modalForm ]-617', 'font-size:13px; background:pink; color:#bf2c9f;', this.modalForm)

     const modalOptions: NgbModalOptions = {
       backdrop: 'static',
       centered: true 
     };
    //  this.modalService.open(edit, { centered: true, size:'xl',  windowClass: 'custom-modal-size' });
    //  this.modalService.open(edit)  
    }
 }
 formatDateForInput(date: Date): string {
  const year = date.getFullYear();
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);
  const hours = ('0' + date.getHours()).slice(-2);
  const minutes = ('0' + date.getMinutes()).slice(-2);

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

 isHTML(str: string): boolean {
  // Simple check if the string contains HTML tags
  return /<\/?[a-z][\s\S]*>/i.test(str);
}
isPlainText(text:any): boolean {
  return typeof text === 'string' && !this.isHTML(text as string);
}

 UpdateNotice(){
  this.showSpinner=true
  this.showUpdate1=false;

  this.showUpdate=true;
 
  this.closeModal();
  let UpdateNotice=
  {
    "noticeId": this.selectedNotice.noticeId,
    "noticeTitle": this.selectedNotice.noticeTitle,
    "description":this.selectedNotice.description,
    "category": this.selectedNotice.category,
    "departmentName": this.selectedNotice.departmentName,
    "createdBy":  this.selectedNotice.createdBy,
    "noticeStartDate": this.selectedNotice.noticeStartDate,
    "noticeEndDate": this.selectedNotice.endDate,
    "noticeCreatedDate":this.selectedNotice.noticeCreatedDate,
   "images_url":this.selectedNotice.images_url,
   "important":this.selectedNotice.important,
   "status": this.selectedNotice.status,
   "noticeBackground": this.selectedNotice.noticeBackground,
   "timeDuration": this.modalForm.value.timeDuration,
  }
  
  this.announcement.updateNotices(UpdateNotice).subscribe(
    (response) => {
      this.showSpinner=false
  
      this.submitted=false
      // this.modalService.dismissAll();
      this.toastr.success('Notice Updated Successfully');
      this.getNotice();
      // this.username        
    },
    (error) => {
      console.error('Error updating user:', error);
      this.toastr.error(error.message);
      this.showSpinner=false

    }
  );

  }
  cancel(){
    this.showUpdate1=false;

  this.showUpdate=true;
 
  }
  noSpacesValidator(control: any) {
    if (control.value && control.value.trim() === '') {
      return { 'onlySpaces': true };
    }
    return null;
  }
  selectedTime: number = 5;
  timerValue: number = 0;
  intervalId: any;

 

}
