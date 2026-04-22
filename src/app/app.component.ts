import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './shared/nav/nav';
import { Foot } from "./shared/foot/foot";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Nav, Foot],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'stock-mate';
}
