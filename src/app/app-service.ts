import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  constructor(private http:HttpClient){}

  getproduct(){
    return this.http.get("https://69c96d1168edf52c954e8303.mockapi.io/new_wallet")
  }

   getdetails(id:number)
  {
    return this.http.get(`https://69c96d1168edf52c954e8303.mockapi.io/new_wallet/${id}`)
  }
}
