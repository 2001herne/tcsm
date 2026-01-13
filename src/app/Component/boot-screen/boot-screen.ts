import { Component } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-boot-screen',
  imports: [],
  templateUrl: './boot-screen.html',
  styleUrl: './boot-screen.scss',
})
export class BootScreen {
  constructor(private router: Router) { }
  onBootComplete() {
    this.router.navigate(["Application", "ProfileSelect"])
  }
}
