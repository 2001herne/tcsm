import {Component, input, Output, OutputEmitterRef} from '@angular/core';
import {NgClass} from '@angular/common';
import {BreadcrumbService} from '../../Service/breadcrumb-service';

@Component({
  selector: 'app-header-bar',
  templateUrl: './header-bar.html',
  styleUrl: './header-bar.scss',
})
export class HeaderBar {

  breadcrumbs: Breadcrumb[] = []

  constructor(protected breadcrumbsService: BreadcrumbService) {
    breadcrumbsService.breadcrumbsChanged.subscribe(($event: Breadcrumb[]) => {
      this.breadcrumbs = $event
    })
  }
  protected readonly Math = Math;
  protected readonly length = length;
}

export interface Breadcrumb {
  text: string
  destructive?: boolean
}
