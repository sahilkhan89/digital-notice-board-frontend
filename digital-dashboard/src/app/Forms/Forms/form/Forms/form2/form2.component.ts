import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormDataService } from 'src/app/services/form-data.service';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
@Component({
  selector: 'app-form2',
  templateUrl: './form2.component.html',
  styleUrls: ['./form2.component.scss'],
})
export class Form2Component implements OnInit {
  @Input()
  templateForm!: FormGroup;
  @Input() fieldInfo: any;
  submitted: boolean= true;
 

  public Editor = ClassicEditor;
  ngOnInit(): void {
    console.log(
      '%c [ this.fieldInfo ]-38',
      'font-size:13px; background:pink; color:#bf2c9f;',
      this.fieldInfo
    );
  }

  formDataValue: string = '';

  submitForm() {
   
    this.submitted = true
    console.log(this.templateForm.value);
    // this.formDataService.setFormData({ formDataValue: this.templateForm });
  }
  
  constructor(private formDataService: FormDataService) {}

 
  
}
