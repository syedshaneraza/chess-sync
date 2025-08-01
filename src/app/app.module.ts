import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainpageComponent } from './pages/mainpage/mainpage.component';
import { IframepageComponent } from './pages/iframepage/iframepage.component';
import { NgxChessBoardModule } from 'ngx-chess-board';

@NgModule({
  declarations: [AppComponent, MainpageComponent, IframepageComponent],
  imports: [BrowserModule, AppRoutingModule, NgxChessBoardModule.forRoot()],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
