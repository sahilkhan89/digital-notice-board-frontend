// communication.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CommunicationService {
  private showSpecialDivSource = new BehaviorSubject<boolean>(false);
  showSpecialDiv$ = this.showSpecialDivSource.asObservable();

  showSpecialDiv() {
    this.showSpecialDivSource.next(true);
  }
}
