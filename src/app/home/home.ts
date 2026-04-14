import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Carousel } from "../carousel/carousel";
import { RouterLink } from "@angular/router";
import { Accordin } from "../accordin/accordin";
import { Card } from "../card/card";
import { AppService } from '../app-service';

@Component({
  selector: 'app-home',
  imports: [Carousel, RouterLink, Accordin, Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
   
   product:any[]=[];
  constructor(private apiservice:AppService,private cdr:ChangeDetectorRef){}
  
  ngOnInit(){
    this.apiservice.getproduct().subscribe((data: any)=>{
    this.product=data;
    this.cdr.detectChanges();
    
  })
  }
    
}

