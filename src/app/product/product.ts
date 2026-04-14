import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AppService } from '../app-service';
import { Card } from "../card/card";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CommonModule,Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
   product:any[]=[];
  constructor(private apiservice:AppService,private cdr:ChangeDetectorRef){}
  
  ngOnInit(){
    this.apiservice.getproduct().subscribe((data: any)=>{
    this.product=data;
    this.cdr.detectChanges();
    
  })
  }
    
}
