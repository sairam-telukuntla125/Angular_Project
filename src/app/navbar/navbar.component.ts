import { Component } from '@angular/core';
import { CartService } from '../cart.service';
import { WishlistService } from '../wishlist.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  len: any;
  wlen:any;
constructor(private cartService:CartService,private ws:WishlistService,private nv:Router){}
ngDoCheck() {

  this.len = this.cartService.getCartLength();
  this.wlen=this.ws.getWishlistLength();
}
username:any;

Logout(){
    localStorage.removeItem("userloggedin");
    this.nv.navigateByUrl("/");
  }

  ngOnInit(){
    if(localStorage.getItem("userloggedin")){
      this.username= localStorage.getItem("userloggedin");
    }else{
      this.nv.navigateByUrl("/");
    }
  }
}
