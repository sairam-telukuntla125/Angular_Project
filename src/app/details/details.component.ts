import { Component } from '@angular/core';
import { ProductsService } from '../products.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../cart.service';
import { WishlistService } from '../wishlist.service';


@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {
reqPid:any;
  constructor(private rw:ActivatedRoute, private ns:ProductsService, private cartService:CartService, private wishlistservice:WishlistService,private router:Router){}
  product:any;

  ngOnInit(){
    this.reqPid= this.rw.snapshot.paramMap.get('pid');
    this.product= this.ns.getProductById(this.reqPid);
  }

  results:any;

  addNow(obj:any){
    this.results = this.cartService.addtoCart(obj);
    alert(this.results);
  }
  
  addToWishlist(obj:any){
  let res = this.wishlistservice.addToWishlist(obj);
  alert(res);
}

buyNow(id: number) {
  this.router.navigate(['user/buy', id]);
}
}
