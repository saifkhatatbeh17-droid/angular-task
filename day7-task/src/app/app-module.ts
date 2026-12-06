import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { CategoriesComponent } from './categories/categories';
import { ProductDetailsComponent } from './product-details/product-details';
import { SpecialOffersComponent } from './special-offers/special-offers';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation';
import { NotFoundComponent } from './not-found/not-found';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    ProductsComponent,
    CategoriesComponent,
    ProductDetailsComponent,
    SpecialOffersComponent,
    CartComponent,
    CheckoutComponent,
    OrderConfirmationComponent,
    NotFoundComponent,
  ],
  imports: [BrowserModule, FormsModule, ReactiveFormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
