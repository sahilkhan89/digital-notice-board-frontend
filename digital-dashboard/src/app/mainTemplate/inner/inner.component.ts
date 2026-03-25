import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-inner',
  templateUrl: './inner.component.html',
  styleUrls: ['./inner.component.scss']
})
export class InnerComponent implements OnInit {
  @Input() currentTemplate :any; 
  @Input() isSelected: boolean | undefined;
  @Output() cardClicked = new EventEmitter<void>();

unselected: any;
  constructor() { }
   
  ngOnInit(): void {   
  }
  
  handleClick() {
    this.cardClicked.emit();
  }
  
  
}
