import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Nivel5Component } from './nivel5/nivel5.component';
import { Nivel2Component } from './nivel2/nivel2.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FootbarComponent } from './footbar/footbar.component';
import { Nivel1Component } from './nivel1/nivel1.component';
import { MapaCursoQuintoComponent } from './mapa-curso-quinto/mapa-curso-quinto.component';

@NgModule({
  declarations: [
    AppComponent,
    Nivel5Component,
    Nivel2Component,
    NavbarComponent,
    FootbarComponent,
    Nivel1Component,
    MapaCursoQuintoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
