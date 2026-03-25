import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }
  private sidebarWidthSubject = new Subject<number>();
  sidebarWidth$ = this.sidebarWidthSubject.asObservable();
  setSidebarWidth(width: number) 
  {
    this.sidebarWidthSubject.next(width);
  }
}
