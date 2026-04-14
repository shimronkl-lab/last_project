import { ChangeDetectorRef, Component, OnInit,} from '@angular/core';
import { AppService } from '../app-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detailpage',
  imports: [CommonModule],
  templateUrl: './detailpage.html',
  styleUrl: './detailpage.css',
})
export class Detailpage implements OnInit {
  product:any;
  id:number=0;

  constructor(
    private apiservice:AppService,
    private cdr:ChangeDetectorRef,
    private route:ActivatedRoute
  ){}

  ngOnInit()
  {
    this.id=Number(this.route.snapshot.params['id']);
    this.apiservice.getproduct().subscribe((data:any)=>{
      this.product=data.find((p:any)=>p.id==this.id);
      this.cdr.detectChanges();
    })
  }
}
