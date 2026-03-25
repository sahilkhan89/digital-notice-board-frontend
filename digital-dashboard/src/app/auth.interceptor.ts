// import { Injectable } from '@angular/core';
// import {
//   HttpRequest,
//   HttpHandler,
//   HttpEvent,
//   HttpInterceptor
// } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { switchMap } from 'rxjs/operators';
// import { AuthService } from '@auth0/auth0-angular';
// @Injectable()
// export class AuthInterceptor implements HttpInterceptor {

//   constructor(private auth: AuthService) {}

//   intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
//     return this.auth.idTokenClaims$.pipe(
//       switchMap((accessToken) => {
//         console.log('Token:', accessToken);

//         // if (accessToken?.['__raw']) {
//           // Check if the request URL is private
//           const isPrivateUrl = request.url.includes('/private/'); 

//             // private
//           if (isPrivateUrl) {
//             const authReq = request.clone({
//               setHeaders: {
//                 Authorization: `Bearer ${accessToken?['__raw']:null}`,
//               },
//             });
//             return next.handle(authReq);
//           }
//         // }
//         // public
//         return next.handle(request);
//       })
//     );
//   }
// }





















// //  Final Code


// // import { Injectable } from '@angular/core';
// // import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
// // import { Observable } from 'rxjs';
// // import { switchMap } from 'rxjs/operators';

// // export class AuthInterceptor implements HttpInterceptor {
// //   constructor(private auth: AuthService) { }
// //   intercept(
// //     request: HttpRequest<any>,
// //     next: HttpHandler
// //   ): Observable<HttpEvent<any>> {

// //     if (this.isPublicApiCall(request)) {
// //         const modifiedRequest = request.clone({
// //         headers: request.headers.delete('Authorization'),
// //       });
// //       return next.handle(modifiedRequest);
// //     }
// //     else {
// //       return next.handle(request);
// //     }
// //   }
// //   private isPublicApiCall(request: HttpRequest<any>): boolean {
// //     return request.url.includes('/public');}
// // }

import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AuthService } from '@auth0/auth0-angular';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private publicUrls: RegExp[] = [
    /\/api\/v1\/user\/admin-list/,
    /\/api\/v1\/notice\/getAll/,
    /\/api\/v1\/notice\/search\/.*/,  // Updated pattern to match dynamic URLs
    /\/api\/v1\/notice\/important/,
    /\/api\/v1\/notice\/getAll\/byfilter/,
    /\/api\/v1\/notice\/byDepartment\/.*/,  // Updated pattern to match dynamic URLs
    /\/api\/v1\/notice\/byCategory\/.*/,
  /\/api\/v1\/notification\/create/
    // Add more public URL patterns as needed
  ];

  constructor(private auth: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return this.auth.idTokenClaims$.pipe(
      switchMap((accessToken) => {

        if (accessToken?.['__raw']) {
          // Check if the request URL is public
          const isPublicUrl = this.publicUrls.some(pattern => pattern.test(request.url));

          if (isPublicUrl) {
          
            // If it's a public URL, do not include the token
            return next.handle(request);
          } else {
            // If it's a private URL, include the token in the request headers
            const authReq = request.clone({
              setHeaders: {
                Authorization: `Bearer ${accessToken['__raw']}`,
              },
            });
            return next.handle(authReq);
          }
        }
        // If there is no access token, proceed without modification
        return next.handle(request);
      })
    );
  }
}



