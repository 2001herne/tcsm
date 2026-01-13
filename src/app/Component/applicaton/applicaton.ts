import {Component, OutputEmitterRef} from '@angular/core';
import {HeaderBar} from '../header-bar/header-bar';
import {RouterOutlet} from '@angular/router';
import {NavInfo} from '../nav-info/nav-info';

@Component({
  selector: 'app-applicaton',
  imports: [
    HeaderBar,
    RouterOutlet,
    NavInfo
  ],
  templateUrl: './applicaton.html',
  styleUrl: './applicaton.scss',
})
export class Applicaton {
}
