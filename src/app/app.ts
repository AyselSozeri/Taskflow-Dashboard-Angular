import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],//Bu Angular’da sayfalar arası geçişi çalıştırır.
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}