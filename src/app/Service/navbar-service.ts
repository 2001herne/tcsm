import { Injectable } from '@angular/core';
import {ReplaySubject} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NavbarService {
  private navbarSubject = new ReplaySubject<NavbarItem[]>(1)

  getNavbar() {
    return this.navbarSubject.asObservable();
  }

  setNavbar(navItems: NavbarItem[]) {
    console.log(navItems)
    this.navbarSubject.next(navItems)
  }
}

export interface NavbarItem {
  key: string[]
  hint: string
  actions: {
    keyname: string
    callback: () => void
  }[]
}
