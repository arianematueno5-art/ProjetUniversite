import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from "./hero/hero";
import { Header } from "./header/header";
import { Features } from "./features/features";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, Header, Features],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('universite-site');
}
