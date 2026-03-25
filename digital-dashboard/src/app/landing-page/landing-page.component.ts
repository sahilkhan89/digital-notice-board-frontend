import { Component, HostListener, OnInit } from '@angular/core';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { trigger, transition, style, animate, state } from '@angular/animations';
import { AnnouncementService } from 'src/app/services/announcement.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '@auth0/auth0-angular';
import { DomSanitizer } from '@angular/platform-browser';
import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { of, switchMap } from 'rxjs';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss'],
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
    
    // trigger('moveRight', [
    //   state('start', style({
    //     transform: 'translateX(100%)',
    //   })),
    //   state('end', style({
    //     transform: 'translateX(0)',
    //   })),
    //   transition('start => end', animate('1000ms ease-out')),
    //   transition('end => start', animate('1000ms ease-in')),
    // ]),
  ],
})
export class LandingPageComponent implements OnInit {
  html: any;
  IsAuthenticate: boolean=false;

  carouselInterval = 2000;
showSpinner: boolean = false;
noticesData: any[] = [];
  faArrowRight = faArrowRight ;
images: any;
constructor(private http:HttpClient,private sanitizer:DomSanitizer,private router: Router, public auth:AuthService , private announcement: AnnouncementService) {
    
}
notices: Array<any> = [
  { id: 1, title: '1 day Workshop in Telly', description: 'Lorem ipsum dolor sit amet Lorem ipsum dolor sit ametconsectetur adipisicing elit. Et, aliquam! consecteturadipisicing elit. Culpa, debitis?Lorem ipsum dolor sitamet consectetur adipisicing elit. Libero, eius.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odio libero similique consequuntur, doloremque repellendus dolor culpa molestiae itaque aut cum? Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, commodi?', category: 'null', departmentName: 'Meg' },
  { id: 2, title: 'Code Olympics Program', description: 'Lorem ipsum dolor sit amet Lorem ipsum dolor sit ametconsectetur adipisicing elit. Et, aliquam! consecteturadipisicing elit. Culpa, debitis?Lorem ipsum dolor sitamet consectetur adipisicing elit. Libero, eius.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odio libero similique consequuntur, doloremque repellendus dolor culpa molestiae itaque aut cum? Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, commodi?', category: 'null', departmentName: 'Iteg' },
  { id: 3, title: 'About Farma Project', description: 'Lorem ipsum dolor sit amet Lorem ipsum dolor sit ametconsectetur adipisicing elit. Et, aliquam! consecteturadipisicing elit. Culpa, debitis?Lorem ipsum dolor sitamet consectetur adipisicing elit. Libero, eius.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odio libero similique consequuntur, doloremque repellendus dolor culpa molestiae itaque aut cum? Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, commodi?', category: 'null', departmentName: 'Beg' },
];
//animation

  
  ngOnInit(): void {
    //this.getNotice()
    this.IsAuthenticate = this.announcement.isUserAuthenticated()

    this.auth.idTokenClaims$.pipe(
      switchMap((accessToken:any) => {
        if (accessToken?.['__raw']) {
          localStorage.setItem('token',accessToken?.['__raw'])
        }
        return of(); 
      })).subscribe()
    this.auth.user$.subscribe((user: any) => {
      const userRole = user['https://digitalboard.com/roles'][0];
      localStorage.setItem('role', userRole);
    });
  }
  convertHtml(desc:any){
    let rawHtml = desc
    this.html = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
   return this.html;
  }
  
  state = 'start';

  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    // You can adjust this threshold based on your needs
    if (scrollPosition > 100) {
      this.state = 'end';
    } else {
      this.state = 'start';
    }
  }
// getNotice() {
//   this.showSpinner = true;

//   this.announcement.getAllNotic().subscribe(
//     (data:any) => {
//       this.noticesData = data.data; 
// 	    // this.currentPage = data.page;
//       this.showSpinner = false;
//       console.log(data);
      
//     },
//     (error) => {
//       console.log(error);
//       this.showSpinner = false;

//     }
//   );
//   //  });

// }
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

}
@Directive({
  selector: '[appScrollAnimation]'
})
export class ScrollAnimationDirective {
  @Input() animationClass: string = 'fade-in'; // Add a default animation class
  constructor(private el: ElementRef) { }
  @HostListener('window:scroll', [])
  onScroll(): void {
    const scrollPosition = window.scrollY + window.innerHeight;
    const elementPosition = this.el.nativeElement.offsetTop;

    if (elementPosition < scrollPosition) {
      this.el.nativeElement.classList.add(this.animationClass);
    }
    else{
      this.el.nativeElement.classList.remove(this.animationClass);
    }
  }


  
}





