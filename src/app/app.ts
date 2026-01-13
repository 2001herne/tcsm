import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {BootScreen} from './Component/boot-screen/boot-screen';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tcsm');
}
