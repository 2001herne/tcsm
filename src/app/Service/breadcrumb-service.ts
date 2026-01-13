import { Injectable } from '@angular/core';
import {ReplaySubject} from 'rxjs';
import {Breadcrumb} from '../Component/header-bar/header-bar';

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbService {
  private breadcrumbSource = new ReplaySubject<Breadcrumb[]>;
  breadcrumbsChanged = this.breadcrumbSource.asObservable()
  emitBreadcrumbs(breadcrumbs: Breadcrumb[]) {
    this.breadcrumbSource.next(breadcrumbs)
  }
}
