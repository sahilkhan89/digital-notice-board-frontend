import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  constructor() { }

  darkArray : Array<{ id: string, img: string, data: string }> = [
    { id: 'd1', img: 'assets/dark/1.png', data: 'Dark background' },
    { id: 'd2', img: 'assets/dark/2.png', data: 'Some data for item 2' },
    { id: 'd3', img: 'assets/dark/3.png', data: 'Some data for item 3' },
    { id: 'd4', img: 'assets/dark/4.png', data: 'Dark background 4' },
    { id: 'd5', img: 'assets/dark/5.png', data: 'Some data for item 2' },
    { id: 'd6', img: 'assets/dark/6.png', data: 'Some data for item 3' },
    { id: 'd7', img: 'assets/dark/7.png', data: 'Dark background' },
    { id: 'd8', img: 'assets/dark/8.png', data: 'Some data for item 2' },
    { id: 'd9', img: 'assets/dark/9.png', data: 'Some data for item 3' },
    { id: 'd10', img: 'assets/dark/10.png', data: 'Dark background' },
    { id: 'd11', img: 'assets/dark/11.png', data: 'Some data for item 2' },
    { id: 'd12', img: 'assets/dark/12.png', data: 'Some data for item 3' },
    { id: 'd13', img: 'assets/dark/13.png', data: 'Some data for item 3' },
    { id: 'd14', img: 'assets/dark/14.png', data: 'Dark background' },
    { id: 'd15', img: 'assets/dark/15.png', data: 'Some data for item 2' },
    { id: 'd16', img: 'assets/dark/16.png', data: 'Some data for item 3' },
    { id: 'd17', img: 'assets/dark/17.png', data: 'Some data for item 3' },
    { id: 'd18', img: 'assets/dark/18.png', data: 'Some data for item 2' },
    { id: 'd19', img: 'assets/dark/19.png', data: 'Some data for item 3' },
    { id: 'd20', img: 'assets/dark/20.png', data: 'Some data for item 3' },


  ];
  lightArray : Array<{ id: string, img: string, data: string }> = [
    { id: 'l0', img: 'assets/background/white.png', data: 'light background' },
    { id: 'l1', img: 'assets/light/1.png', data: 'light background' },
    { id: 'l2', img: 'assets/light/2.png', data: 'Some data for item 2' },
    { id: 'l3', img: 'assets/light/3.png', data: 'Some data for item 3' },
    { id: 'l4', img: 'assets/light/4.png', data: 'light background 4' },
    { id: 'l5', img: 'assets/light/5.png', data: 'Some data for item 2' },
    { id: 'l6', img: 'assets/light/6.png', data: 'Some data for item 3' },
    { id: 'l7', img: 'assets/light/7.png', data: 'light background' },
    { id: 'l8', img: 'assets/light/8.png', data: 'Some data for item 2' },
    { id: 'l9', img: 'assets/light/9.png', data: 'Some data for item 3' },
    { id: 'l10', img: 'assets/light/10.png', data: 'light background' },
    { id:'l11', img: 'assets/light/11.png', data: 'Some data for item 2' },
    { id: 'l12', img: 'assets/light/12.png', data: 'Some data for item 3' },
    { id: 'l13', img: 'assets/light/13.png', data: 'Some data for item 3' },
    { id: 'l14', img: 'assets/light/14.png', data: 'light background' },
    { id:'l15', img: 'assets/light/15.png', data: 'Some data for item 2' },
    { id: 'l16', img: 'assets/light/16.png', data: 'Some data for item 3' },
    { id: 'l17', img: 'assets/light/17.png', data: 'Some data for item 3' },
    { id:'l18', img: 'assets/light/18.png', data: 'Some data for item 2' },
    { id: 'l19', img: 'assets/light/19.png', data: 'Some data for item 3' },
    { id: 'l20', img: 'assets/light/20.png', data: 'Some data for item 3' },


  ];
  selectedImage: string = ''; 
  selectedId:string ='';
  setBackgroundImage(image: string,id:string) {
    this.selectedImage = image;
    this.selectedId = id;
  }
  getTextColor(): string {
   
    return this.selectedId && this.darkArray.some(item => item.id === this.selectedId) ? 'white' : 'black';
  }
}
