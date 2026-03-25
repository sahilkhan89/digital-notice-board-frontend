import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
interface DataItem {
  id: number;
  value: string;
  label:string;
  img: string;
}

@Component({
  selector: 'app-child-stepper',
  templateUrl: './child-stepper.component.html',
  styleUrls: ['./child-stepper.component.scss'],
})
export class ChildStepperComponent implements OnInit {
   showSecondDiv = true;

  faArrowRight = faArrowRight;
  announcementType: any;
  card: any;
  static classList: any;
  selectedType: any = '';
  
  constructor(private router: Router, private auth: AuthService) {}
  @Input() title: string = '';
  @Output() cardSelected = new EventEmitter<boolean>();
  @Output() buttonClicked = new EventEmitter<void>();
  hideHeading = false;
  selected: boolean = false;
  isVisible: boolean = true;
  // toggleSelection() {
  //   this.selected = !this.selected;
  //   this.cardSelected.emit(this.selected);
  // }
  showFirstSet = false;
  showSecondSet = false;
  showButton = true;
  dataItems2: DataItem[] = [
    { id: 1, value: 'Excellence_Group', img: 'assets/department.png' ,label:'Excellence Group'},
    { id: 2, value: 'Accounts', img: 'assets/account2.png' , label:'Accounts'},
  ];
  dataItems: DataItem[] = [
    { id: 1, value: 'Iteg', label:'ITEG', img: 'assets/itegvector.png' },
    { id: 2, value: 'Meg', label:'MEG', img: 'assets/megvector.png' },
    { id: 3, value: 'Beg', label:'BEG', img: 'assets/begvector.png' },
    { id: 4, value: 'All', label:'ALL', img: 'assets/department.png' },

  ];

  dataItems1: DataItem[] = [
    { id: 1, value: 'Accounts', img: 'assets/account2.png' , label:'Accounts'},
    { id: 2, value: 'Guest', img: 'assets/Guest.png' , label:'Guest'},
    { id: 3, value: 'Sports', img: 'assets/chess.png' , label:'Sports'},
    { id: 4, value: 'Events', img: 'assets/event.png' , label:'Events'},
  ];
  selectedCard: any = '';
  selectCardType: any = '';
  ngOnInit(): void 
  {}
  nextCard() {
    if (this.selectedCard === 'Excellence_Group') {
      this.showFirstCards();
    } else if (this.selectedCard === 'Accounts') {
      this.redirectToStepperComponent();
    }
    this.showButton = false;
    this.hideHeading = true;
  }
  redirectToStepperComponent() {
    this.router.navigate(['/createNotice',this.selectedType]);
}
  showFirstCards(): void {
    this.showFirstSet = true;
    this.showSecondSet = false;
    this.buttonClicked.emit();
    this.isVisible = false;
  }

  showSecondCards(): void {
    this.showSecondSet = true;
    this.showFirstSet = false;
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
    
  }

  navigate() {
    console.log(
      '%c [  ]-100',
      'font-size:13px; background:pink; color:#bf2c9f;'
    );
    this.router.navigate(['/createNotice', this.selectedType]);
  }
  goBack() {
    this.showFirstSet = false;
    this.showSecondSet = false
    this.hideHeading = false;
    this.showButton = true;
    this.isVisible = true;
  }
}
