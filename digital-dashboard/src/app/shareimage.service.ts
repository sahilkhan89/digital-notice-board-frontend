import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShareimageService {

  constructor() { }
  private imageData = new BehaviorSubject<string | null>(null);
  currentImage = this.imageData.asObservable();

  updateImage(image: string | null): void {
    this.imageData.next(image);
  }
}
