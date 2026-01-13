import {ChangeDetectorRef, Component, output} from '@angular/core';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {AsyncPipe} from '@angular/common';
import {ProfileService} from '../../Service/profile-service';
import {Profile} from '../../model/Profile';
import {NavbarService} from '../../Service/navbar-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-profile-select',
  templateUrl: './profile-select.html',
  styleUrl: './profile-select.scss',
})
export class ProfileSelect{

  protected selected! : number;
  protected profiles: Profile[] = [];
  protected selectStart = 0;
  protected selectEnd = 2;

  constructor(private breadcrumbsService: BreadcrumbService,
              private profileService: ProfileService,
              private navbarService: NavbarService,
              private changeDetector: ChangeDetectorRef,
              private router: Router) {
  }

  ngOnInit() {
    this.select(-1)
    this.profileService.getProfiles().subscribe((profileArray) => {
      this.profiles = profileArray
      this.changeDetector.detectChanges()
    })
    this.breadcrumbsService.emitBreadcrumbs([
      {text: "Select Profile"},
    ])
  }

  select(index: number) {
    if (index >= -1 && index < this.profiles.length) {
      this.selected = index;
      if (index == -1) {
        this.navbarService.setNavbar([{
          key: ['UP', "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => {
              this.select(this.selected - 1)
            }
          }, {
            keyname: 'ArrowDown',
            callback: () => {
              this.select(this.selected + 1)
            }
          }]
        }, {
          key: ['ENTER'],
          hint: 'Create',
          actions: [{
            keyname: "Enter",
            callback: () => {
              this.router.navigate(["Application", "ProfileCreate"])
            }
          }]
        }])
      } else {
        this.navbarService.setNavbar([{
          key: ['UP', "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => {
              this.select(this.selected - 1)
            }
          }, {
            keyname: 'ArrowDown',
            callback: () => {
              this.select(this.selected + 1)
            }
          }]
        }, {
          key: ['DEL'],
          hint: 'Delete Profile',
          actions: [{
            keyname: 'Delete',
            callback: () => {
              this.router.navigate(["Application", "ProfileDelete", this.profiles[this.selected].id])
            }
          }]
        }, {
          key: ['E'],
          hint: 'Edit',
          actions: [{
            keyname: 'e',
            callback: () => {
              this.router.navigate(["Application", "ProfileEdit", this.profiles[this.selected].id])
            }
          }]
        }, {
          key: ['ENTER'],
          hint: 'Load Profile',
          actions: [{
            keyname: "Enter",
            callback: () => this.router.navigate([
              "Application",
              "ProfileLoaded",
              this.profiles[this.selected].id
            ])
          }]
        }])
      }
      this.selectStart = this.selected <= 1 ? 0 : this.selected - 1
      this.selectEnd = Math.max(this.selected + 1, 2)
    }
  }


}
