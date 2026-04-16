import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { ProductsComponent } from './products/products.component';
import { CartComponent } from './cart/cart.component';
import { OrdersComponent } from './orders/orders.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { DetailsComponent } from './details/details.component';
import { BuynowComponent } from './buynow/buynow.component';
import { AdminComponent } from './admin/admin.component';
import { ManageProductsComponent } from './manage-products/manage-products.component';
import { AddProductsComponent } from './add-products/add-products.component';

const routes: Routes = [
   {path:'',component:LoginComponent},
   {path:'user',component:NavbarComponent,
   children:[
    {path:'home',component:HomeComponent},
    {path:'products',component:ProductsComponent},
    {path:'details/:pid',component:DetailsComponent},
    {path:'cart',component:CartComponent},
    {path:'user/buy/:id',component:BuynowComponent},
    {path:'orders',component:OrdersComponent},
    {path:'wishlist',component:WishlistComponent}
   ]
  }, 

  {path:'admin' ,component:AdminComponent,
    children:[
      {path:'managepro',component:ManageProductsComponent},
      {path:'addpro',component:AddProductsComponent}
    ]

  },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
