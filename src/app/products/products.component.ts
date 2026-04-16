import { Component } from '@angular/core';
import { ProductsService } from '../products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  constructor(private service:ProductsService,private router:Router){}
  products:any;
  ngOnInit(){
    
    this.service.getProducts().subscribe((res)=>{
      this.products=res;
    })
  }
  openDetails(pid:any){
this.router.navigateByUrl("/user/details/"+pid);
  }
}

