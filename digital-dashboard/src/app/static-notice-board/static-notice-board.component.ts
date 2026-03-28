import { Component, OnInit } from '@angular/core';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { trigger, transition, style, animate } from '@angular/animations';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '@auth0/auth0-angular';
import { DomSanitizer } from '@angular/platform-browser';
import { darkArray } from 'src/app/theme';
import { lightArray } from 'src/app/theme';
@Component({
  selector: 'app-static-notice-board',
  templateUrl: './static-notice-board.component.html',
  styleUrls: ['./static-notice-board.component.scss'],
  animations: [
    trigger('cardAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('300ms', style({ opacity: 0 })),
      ]),
    ]),
  ],
  
})
export class StaticNoticeBoardComponent implements OnInit {
  html: any;
  showDiv = true;
  carouselData: any[] = [];
  carouselInterval: number = 5000;
showSpinner: boolean = false;
noticesData: any[] = [];
noticesData1: any[] = [];
backgroundImageId:any;
backgroundImage:any;
Color ='';
Color2 ='';
  faArrowLeft = faArrowLeft ;
images: any;
Array: any;
  index: number = 1;
  count: number = 0;
  // allImages: any;
  isDarkMode: boolean = localStorage.getItem('darkMode') === 'true';
  trendingNotices: any[] = [];
constructor(private http:HttpClient,private sanitizer:DomSanitizer, private auth:AuthService , private announcement: AnnouncementService) {
    
}
  ngOnInit(): void {
    this.getImportantNotic();
    this.getNotice();
  }
  convertHtml(desc:any, limit: number){
    if (desc?.length > limit) {
      return desc.substring(0, limit) + '...';
    }
    let rawHtml = desc
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  convertHtml1(desc: any, limit: number) {
    if (desc?.length > limit) {
      return desc.substring(0, limit) + '...';
    }
    let rawHtml = desc
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
    return this.html;
  }
  currentPage = 1;
  itemsPerPage: number = 12;
  totalCount: number = 0;
  id: any;

  onSlideChange($event:any){
    if(this.index === this.count){
      this.index = 0
    }
    this.carouselInterval = this.noticesData[this.index++]?.timeDuration
  }
  getImportantNotic(){
    this.showSpinner = true;
      this.announcement.getAllimportant().subscribe(
        (data) => {
          this.noticesData1 = data.data; 
          // this.showDiv = false;
        },
        (error) => {
          console.log(error);
        }
      );
  }


getNotice() {
  this.showSpinner = true;
  this.announcement.getAllNotic().subscribe(
    (data) => {
          this.showDiv = false;
          this.noticesData = data.data;
          this.count = this.noticesData.length
          this.carouselInterval = this.noticesData[0].timeDuration
    },
    (error) => {
      console.log(error);
    }
  );
}
getBackgroundImage(imageId: string): string {
  const darkImage = darkArray.find(item => item.id === imageId);
  const lightImage = lightArray.find(item => item.id === imageId);

  const backgroundImageUrl = darkImage ? darkImage.img : (lightImage ? lightImage.img : '');
  this.Color = imageId && darkArray.some(item => item.id === imageId) ? 'white' : 'black';
  this.Color2 = imageId && darkArray.some(item => item.id === imageId) ? 'white' : '#4B49AC';
  
  // Return safe CSS value, use 'none' if no background image is found
  if (!backgroundImageUrl) {
    return 'none';
  }
  return `url('${backgroundImageUrl}')`;
}

getSafeImageUrl(imageUrl: string | undefined): string {
  // Return safe image URL with fallback for invalid or missing URLs
  if (!imageUrl || typeof imageUrl !== 'string') {
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjYWFhIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Ob3QgQXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg==';
  }
  return imageUrl;
}

onImageError(event: any): void {
  // Handle broken images by setting fallback placeholder
  event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjYWFhIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Ob3QgQXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg==';
}

toggleDarkMode(): void {
  this.isDarkMode = !this.isDarkMode;
  localStorage.setItem('darkMode', this.isDarkMode.toString());
  document.body.classList.toggle('dark-mode', this.isDarkMode);
}

getTrendingNotices(): any[] {
  // Get top 3 notices - combine all notices and sort by views/relevance
  const allNotices = [...this.noticesData, ...this.noticesData1];
  return allNotices
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);
}

// noticesData1: any[] = [
//   {
//     id: 1,
//     noticeTitle: 'Sports ipsum dolor sit amet consectetur, ',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'none',
//     category: 'Sports'
//   },
//   {
//     id: 2,
//     noticeTitle: 'Iteg ipsum dolor sit amet consectetur, ',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'Iteg',
//     category: 'none'
//   },
//   {
//     id: 3,
//     noticeTitle: 'Accounts ipsum dolor sit amet consectetur, ',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'none',
//     category: 'Accounts'
//   },
// ];


// noticesData: any[] = [
//   {
//     id: 1,
//     noticeTitle: 'Sports',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio Quia error in adipisci optio odio.',
//     departmentName: 'none',
//     category: 'Sports'
//   },
//   {
//     id: 2,
//     noticeTitle: 'Iteg',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'Iteg',
//     category: 'none'
//   },
//   {
//     id: 3,
//     noticeTitle: 'Accounts',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiore Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optios eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'none',
//     category: 'Accounts'
//   },
//   {
//     id: 4,
//     noticeTitle: 'Meg',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'Meg',
//     category: 'none'
//   },
//   {
//     id: 5,
//     noticeTitle: 'Events',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'none',
//     category: 'Events'
//   },
//   {
//     id: 6,
//     noticeTitle: 'Beg',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'Beg',
//     category: 'none'
//   },
//   {
//     id: 7,
//     noticeTitle: 'Guest',
//     description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur Lorem ipsum dolor sit amet consectetur, adipisicing elit. In neque animi asperiores nesciunt dolor veritatis impedit cumque consequuntur sapiente dolore, perspiciatis itaque iure, sint temporibus saepe alias veniam? Ipsum sequi commodi alias consequatur nulla eum asperiores eveniet impedit perferendis distinctio, natus tempore modi. Labore perferendis corrupti facilis harum ducimus nisi quas distinctio saepe commodi nemo maiores consectetur incidunt beatae nesciunt ipsum sequi, quo officiis rerum eum molestias hic animi aliquam voluptates? Molestiae magnam, iste ratione assumenda doloremque alias consequatur inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio inventore in odio molestias voluptatibus aliquam officiis quod nemo consectetur asperiores eveniet eius omnis ut? Quia error in adipisci optio odio.',
//     departmentName: 'none',
//     category: 'Guest'
//   },
 
// ];
// carouselImages: string[] = [
//   'https://plus.unsplash.com/premium_photo-1700391547517-9d63b8a8b351?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw1fHx8ZW58MHx8fHx8',
//   'https://plus.unsplash.com/premium_photo-1698437856426-1a8f8b4a866d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D',
//   'https://images.unsplash.com/photo-1682686581218-82326951f4ad?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxlZGl0b3JpYWwtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D',
//   // Add more image URLs as needed
// ];

isDarkTheme = false;

toggleTheme() {
  this.isDarkTheme = !this.isDarkTheme;

}


}
