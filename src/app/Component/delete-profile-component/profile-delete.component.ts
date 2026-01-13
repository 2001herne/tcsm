import {Component, effect, input} from '@angular/core';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {NavbarService} from '../../Service/navbar-service';
import {Profile} from '../../model/Profile';
import {ProfileService} from '../../Service/profile-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-delete-profile-component',
  imports: [],
  templateUrl: './profile-delete.component.html',
  styleUrl: './profile-delete.component.scss',
})
export class ProfileDelete {

  profileId = input.required<string>()
  protected profile!: Profile

  constructor(private breadcrumbService: BreadcrumbService,
              protected profileService: ProfileService,
              private navbarService: NavbarService,
              private router: Router) {
  }

  ngOnInit() {
    this.navbarService.setNavbar([{
      key: ["N"],
      hint: "No",
      actions: [{
        keyname: 'n',
        callback: () => {
          this.router.navigate(["Application", "ProfileSelect"])
        }
      }]
    }, {
      key: ["Y"],
      hint: "Yes",
      actions: [{
        keyname: 'y',
        callback: () => {
          this.profileService.delete(this.profileService.getProfile(this.profileId()) as Profile)
          this.router.navigate(["Application", "ProfileSelect"])
        }
      }]
    }])
    this.profile = this.profileService.getProfile(this.profileId()) as Profile
    this.breadcrumbService.emitBreadcrumbs([{
      text: this.profile.name
    }, {
      text: "Delete",
      destructive: true
    }])
  }
}
