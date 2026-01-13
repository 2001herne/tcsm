import {ChangeDetectorRef, Component, HostListener} from '@angular/core';
import {NavbarItem, NavbarService} from '../../Service/navbar-service';

@Component({
  selector: 'app-nav-info',
  imports: [],
  templateUrl: './nav-info.html',
  styleUrl: './nav-info.scss',
})
export class NavInfo {

  navItems: NavbarItem[] = [];

  constructor(private navbarService: NavbarService,
              private changeDetectorRef: ChangeDetectorRef) {
    navbarService.getNavbar().subscribe((navItems) => {
      this.navItems = navItems;
      this.changeDetectorRef.detectChanges()
    })
  }

  @HostListener('window:keyup', ['$event'])
  onKeyup($event: KeyboardEvent) {
    for (let navItem of this.navItems) {
      for (let action of navItem.actions) {
        if (action.keyname == $event.key) {
          action.callback();
        }
      }
    }
  }

}
