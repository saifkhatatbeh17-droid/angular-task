import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { CategoriesComponent } from './categories/categories';
import { ProductDetailsComponent } from './product-details/product-details';
import { SpecialOffersComponent } from './special-offers/special-offers';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation';
import { NotFoundComponent } from './not-found/not-found';
import { ProductManagementComponent } from './product-management/product-management';
import { EditProductComponent } from './edit-product/edit-product';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'special-offers', component: SpecialOffersComponent },
  { path: 'product-management', component: ProductManagementComponent },
  { path: 'product-management/edit/:id', component: EditProductComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-confirmation', component: OrderConfirmationComponent },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
