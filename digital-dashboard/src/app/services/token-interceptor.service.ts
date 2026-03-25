// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class TokenInterceptorService {

//   constructor() { }
// }
//  =========================

// import { Injectable } from '@angular/core';
// import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
// //import { AuthService } from './auth.service'; // Replace with your authentication service
// import { AnnouncementService } from '../services/announcement.service';
// import { AuthService } from '@auth0/auth0-angular';


// @Injectable()
// export class TokenInterceptorService implements HttpInterceptor {
//   Token: any;
//   constructor(private auth: AuthService) {}

//   intercept(request: HttpRequest<any>, next: HttpHandler) {
//     // Get the JWT token from your authentication service
//    // const token = this.AnnouncementService.getToken();

//     // Clone the request and add the Authorization header with the token
//    // if (token) {
//       request = request.clone({
//         setHeaders: {
//           Authorization: `Bearer ${this.Token}`
//         }
//       });
//    // }

//     return next.handle(request);
//   }
// }
//==========================

// auth.interceptor.ts

// import { Injectable } from '@angular/core';
// import {
//   HttpInterceptor,
//   HttpRequest,
//   HttpHandler,
//   HttpEvent,
// } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { AuthService } from './auth.service';

// @Injectable()
// export class TokenInterceptorService implements HttpInterceptor {
//   constructor(private authService: AuthService) {}

//   intercept(
//     request: HttpRequest<any>,
//     next: HttpHandler
//   ): Observable<HttpEvent<any>> {
//     // Get the token from the authentication service
//     const token = this.authService.getToken();

//     // Clone the request and add the token to the headers
//     if (token) {
//       request = request.clone({
//         setHeaders: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//     }

//     // Pass the request to the next handler
//     return next.handle(request);
//   }
// }   ========================


import {  
  HttpRequest,  
  HttpHandler,  
  HttpEvent,  
  HttpInterceptor  
} from '@angular/common/http';  
import { Injectable } from '@angular/core';
//import { AuthService } from './auth/auth.service';  
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})  
export class TokenInterceptorService implements HttpInterceptor { 
   constructor() {} 
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {  
  let token = ''
  let  jwttoken = req.clone({  
      setHeaders: {  
        Authorization: 'bearer' + token  
      }  
    })
        return next.handle(jwttoken);  
  }  
}  


