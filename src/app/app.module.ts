import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Nivel5Component } from './components/nivel5/nivel5.component';
import { Nivel4Component } from './components/nivel4/nivel4.component';
import { Nivel3Component } from './components/nivel3/nivel3.component';
import { Nivel6Component } from './components/nivel6/nivel6.component';
import { Nivel2Component } from './nivel2/nivel2.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FootbarComponent } from './footbar/footbar.component';
import { Nivel1Component } from './nivel1/nivel1.component';

@NgModule({
  declarations: [
    AppComponent,
    Nivel5Component,
    Nivel4Component,
    Nivel3Component,
    Nivel6Component,
    Nivel2Component,
    NavbarComponent,
    FootbarComponent,
    Nivel1Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
