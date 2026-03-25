

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { api } from 'src/environments/environment';
// import { api } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  base_url = api.apiUrl
  constructor(private http: HttpClient) {

  }


}

