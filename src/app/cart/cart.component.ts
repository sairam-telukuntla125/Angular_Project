import { Component } from '@angular/core';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {

constructor(private cartService: CartService) {}
    cartItems: any;


  ngOnInit() {
    this.cartService.getCartItems().subscribe((res) => {
      this.cartItems = res;
    });
  }
}
