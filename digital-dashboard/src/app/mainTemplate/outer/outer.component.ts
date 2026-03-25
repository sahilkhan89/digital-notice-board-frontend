import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { account,culture,guest,sports } from '../template-details';

@Component({
  selector: 'app-outer',
  templateUrl: './outer.component.html',
  styleUrls: ['./outer.component.scss'],
})
export class OuterComponent implements OnInit {
  @Input() type:any
  templatesArray: any[] = [
    {
      fields: {
        title: 'one',
        description: true,
      },
      fieldsInfo: [
        { key: 'title', label:'Title', type:'text' },
        { key: 'description', label:'Description', type:'textarea' },
      ],
      selected: false,
    },
    {
      fields: {
        title: 'two',
        description: true,
        date: true,
      },
      fieldsInfo: [
        { key: 'title', label:'Title', type:'text' },
        { key: 'description', label:'Description', type:'textarea'},
        { key: 'date', label:'Date', type:'date'},
      ],
      selected: false,
      bg: 'assets/poster1.png',
    },

    {
      fields: {
        title: 'three',
        description: true,
        date: true,
        name: true,
      },
      fieldsInfo: [
        { key: 'title', label:'Title', type: 'text'},
        { key: 'description', label:'Description', type: 'textarea'},
        { key: 'date', label:'Date', type: 'date'},
        { key: 'name', label:'Name', type:'text'},
      ],
      selected: false,
      bg: 'assets/poster2.png',
    },
    {
      fields: {
        title: 'four',
        description: true,
        date: true,
        name: true,
        contact: true,
      },
      fieldsInfo: [
        { key:'title',label:'Title', type:'text'},
        { key:'description',label:'Description', type:'textarea'},
        { key:'date',label:'Date',type:'date'},
        { key:'name',label:'Name',type:'text'},
        { key:'contact',label:'Contact',type:'tel'},
      ],
      selected: false,
      bg: 'assets/poster3.png',
    },
  ];
  selectedTemplate: any;
  templateForm: any;
  showForm: boolean = false;
  fieldInfo: any;
  showTemplate: boolean = true;
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    if(this.type ==='sports'){
      this.templatesArray = sports
    }
    else if( this.type ==='account'){
      this.templatesArray = account
    }
    else if( this.type ==='culture'){
      this.templatesArray = culture
    }
    else if( this.type ==='guest'){
      this.templatesArray = guest
    }
  }
  selectTemplate(temp: any) {
    this.selectedTemplate = temp;
  }
  onSelect() {
    this.showForm = true;
    this.showTemplate = false;
    const formControls: any = {};
    let key = Object.keys(this.selectedTemplate.fields);
    key.forEach((ele) => {
      formControls[ele] = [null, Validators.required];
    });
    this.templateForm = this.fb.group(formControls);
    this.fieldInfo = this.selectedTemplate.fieldsInfo;
  }
}
