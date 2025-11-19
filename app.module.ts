import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    BrowserModule,
    AppComponent // Standalone component import
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
