import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Nivel5Component } from './components/nivel5/nivel5.component';
import { Nivel4Component } from './components/nivel4/nivel4.component';

@NgModule({
  declarations: [
    AppComponent,
    Nivel5Component,
    Nivel4Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
