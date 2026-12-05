import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { CategoriesComponent } from './categories/categories';
import { ProductDetailsComponent } from './product-details/product-details';
import { SpecialOffersComponent } from './special-offers/special-offers';
import { NotFoundComponent } from './not-found/not-found';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    ProductsComponent,
    CategoriesComponent,
    ProductDetailsComponent,
    SpecialOffersComponent,
    NotFoundComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
