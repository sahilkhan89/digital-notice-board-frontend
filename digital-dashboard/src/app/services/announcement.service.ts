import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { api } from 'src/environments/environment'
import { Observable, count } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalComponent } from '../modal/modal.component';


@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {
  userRole: any;
  getValue() {
    throw new Error('Method not implemented.');
  }
 

  base_url = api.apiUrl;
  getToken: any;

  private isModalOpen = false;
  user$: any;
  // pageNumber: any;
  // itemPerPage: any;

  constructor(private http: HttpClient, private announcement: NgbModal) {}
   
  
  openEmailModal() {
    //const modalRef = this.announcement.open(ModalComponent, { size: 'md' });
    // Additional modal configuration or data binding can be done here
    if (!this.isModalOpen) {
      this.isModalOpen = true;
      const modalRef = this.announcement.open(ModalComponent, { size: 'md' });
      modalRef.result.then(
        () => {
          this.isModalOpen = false;
        },
        () => {
          this.isModalOpen = false;
        }
      );
  }
}
  public addNotice(notice: any) {
    return this.http.post(`${this.base_url}/notice/add`, notice)
  }
  getAllNotic(): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/getAll`);
  }
  
  getAllNoticIteg(currentPage: number, itemsPerPage: number): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/byDepartment/Iteg?page=${currentPage}&size=${itemsPerPage}`);
  }
  updateNotice(updatedData: any):Observable<any>{
    return this.http.put(`${this.base_url}/notice/update`,updatedData);
  }

  getAllimportant(): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/important`);
  }


  getAllNoticeBypage(currentPage: number, itemsPerPage: number ) {
    return this.http.get<any>(`${this.base_url}/notice/getAll?page=${currentPage}&size=${itemsPerPage}`);
  }
  getTotalCount(): Observable<number> {
    return this.http.get<number>(`${this.base_url}/notice/count`);
  }
  getAllNoticMeg(currentPage: number, itemsPerPage: number): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/byDepartment/Meg?page=${currentPage}&size=${itemsPerPage}`);
  }
  
  getAllNoticBeg(currentPage: number, itemsPerPage: number): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/byDepartment/Beg?page=${currentPage}&size=${itemsPerPage}`);
  }
  getAdmine(): Observable<any> {
    return this.http.get<any>(`${this.base_url}/user/admin-list`);
  }
  getAdmins(currentPage: number, itemsPerPage: number): Observable<any>{
    return this.http.get<any>(`${this.base_url}/user/FindAllUser?page=${currentPage}&size=${itemsPerPage}`);
  }
  createNotification(data: any): Observable<any> {
    return this.http.post<any>(`${this.base_url}/notification/create`, data);
  }
  createAdmins(data1: any): Observable<any> {
    return this.http.post<any>(`${this.base_url}/user/signup`, data1);
  }
  // getAdmine(): Observable<any> {
  //   return this.http.get<any>(`${this.base_url}/user/FindAllUser`);
  // }
  getUserEmail(userEmail:any):Observable<any>{
    return this.http.get<any>(`${this.base_url}/user/getByEmail?email=${userEmail}`);
  }

  getAccounts(currentPage: number, itemsPerPage: number): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/byDepartment/Accounts?page=${currentPage}&size=${itemsPerPage}`);
  }
  getSports(currentPage: number, itemsPerPage: number): Observable<any> {
    // return this.http.get<any>(`${this.base_url}/notice/byCategory/Sports?page=${currentPage}&size=${itemsPerPage}`);
    // return this.http.get<any>(`${this.base_url}/notice/getAll/byfilter?categories=Sports`);
    return this.http.get<any>(`${this.base_url}/notice/byCategory/Sports?page=${currentPage}&size=${itemsPerPage}`);
  }
  getEvents(currentPage: number, itemsPerPage: number): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/byCategory/Event?page=${currentPage}&size=${itemsPerPage}`);
  }
  getGuest(currentPage: number, itemsPerPage: number): Observable<any> {
    return this.http.get<any>(`${this.base_url}/notice/byCategory/Guest?page=${currentPage}&size=${itemsPerPage}`);
  }
    // setUserRole(role: string): void {
    //   this.userRole = role;
    // }

    getUserRole(): string {
      let role = localStorage.getItem('role') 
      return role || 'user';
    }
    isUserAuthenticated(): boolean {
      let token = localStorage.getItem('token') 
      if(token)return true
      else return false
    }

    // getAdmine(): Observable<any> {
    //   return this.http.get<any>(`${this.base_url}/user/FindAllUser`);
    // }
    getAdminByEmail(notice: any): Observable<any>{
      return this.http.get<any>(`${this.base_url}/user/getByEmail/${notice.userName}`);
    }
    // getNoticeByAdmin(notice: any): Observable<any[]>{
    //  return this.http.get<any[]>(`${this.base_url}/notice/getAll/byAdminEmail/${notice}`);
    // }
    getNoticeByAdmin(notice: any,currentPage: number, itemsPerPage: number): Observable<any[]>{
      return this.http.get<any[]>(`${this.base_url}/notice/getAll/byAdminEmail/${notice}?page=${currentPage}&size=${itemsPerPage}`);
     }
 
       updateUser(updatedData: any):Observable<any>{
      return this.http.put(`${this.base_url}/user/update`,updatedData);
    }
    searching(SEARCH: String):Observable<any>{
      return this.http.get(`${this.base_url}/notice/search/${SEARCH}`);
    }

    adminSearch(Name: String):Observable<any>{
 
  return this.http.get(`${this.base_url}/user/searching/admin/${Name}`);  
    }                                   
    // http://localhost:9090/api/v1/notice/search/{text}


    // addFilter(department:any, categories:any, admins:any): Observable<any> {
    //   return this.http.get(`${this.base_url}/notice/getAll/byfilter?department=${department}&categories=${categories}&admins=${admins}`);

    //   //localhost:9090/api/v1/notice/getAll/byfilters?department=Iteg&department=Meg&categories=sport&categories=Event&admins=sultan&admins=sahil&status=importan
    // }
    addFilter(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/getAll/byfilter?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }

    categoryFiltersIteg(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byDepartment/Iteg?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }
    categoryFiltersMeg(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byDepartment/Meg?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }

    categoryFiltersBeg(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byDepartment/Beg?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }

    categoryFiltersAccount(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byDepartment/Accounts?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }

    filterByDepartmentsS(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byCategory/Sports?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }
    filterByDepartmentsE(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byCategory/Event?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }
    filterByDepartmentsG(url:any,currentPage: number, itemsPerPage: number): Observable<any>{
      return this.http.get(`${this.base_url}/notice/byCategory/Guest?${url}&page=${currentPage}&size=${itemsPerPage}`);
    }

    // checkStatus(newStatus:any): Observable<any>{
    //   return this.http.put(`${this.base_url}/notice/update`,{status: newStatus});
     
    // }
      

    checkStatus( noticeStatus:any){
      return this.http.put(`${this.base_url}/notice/update` , noticeStatus);
    }
    

    updateNotices(updateNotice:any){
      return this.http.put(`${this.base_url}/notice/update` , updateNotice);
    }
    

    getCategoryCount(): Observable<any> {
      return this.http.get(`${this.base_url}/notice/activeNoticeCategoryCount`);
    }

    getDaysDeptCount(): Observable<any> {
      return this.http.get(`${this.base_url}/notice/last7Days`);
    }
    getDepartmentCount():Observable<any>{
      return this.http.get(`${this.base_url}/notice/activeNoticeDepartmentCount`);
    }
    getDeptCountBySuperAdmin():Observable<any>{
      return this.http.get(`${this.base_url}/notice/NoticeCategoryCountBySuperAdmin`);
    }
    getScheduleNoticesAll():Observable<any>{
      return this.http.get(`${this.base_url}/notice/getall/draft`);
    }
    getScheduleNotices1(notice:any,currentPage: number, itemsPerPage: number):Observable<any>{
      return this.http.get(`${this.base_url}/notice/getAll/draft/byAdminEmail/${notice}?page=${currentPage}&size=${itemsPerPage}`);
    }
   
  }
  
  

  


