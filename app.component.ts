import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular Data Binding Demo';
  message = 'Hello Angular!';
  imageUrl = 'https://via.placeholder.com/200';
  isSpecial = true; // for class binding
  fontSize = 24;    // for style binding
  color = 'purple';
}
