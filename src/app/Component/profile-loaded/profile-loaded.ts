import {Component, input} from '@angular/core';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {NavbarService} from '../../Service/navbar-service';
import {ProfileService} from '../../Service/profile-service';
import {Router} from '@angular/router';
import {Profile} from '../../model/Profile';

@Component({
  selector: 'app-profile-loaded',
  imports: [],
  templateUrl: './profile-loaded.html',
  styleUrl: './profile-loaded.scss',
})
export class ProfileLoaded {
  protected profileId = input.required<string>()
  protected profile!: Profile

  constructor(private breadcrumbService: BreadcrumbService,
              private navbarService: NavbarService,
              private profileService: ProfileService,
              private router: Router) {
  }

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.profileId()) as Profile
    this.breadcrumbService.emitBreadcrumbs([{
      text: `${this.profile.name} Loaded`
    }])
    this.navbarService.setNavbar([{
      key: ["ESC"],
      hint: "Back",
      actions: [{
        keyname: "Escape",
        callback: () => this.router.navigate(["Application", "ProfileSelect"])
      }]
    }])
  }

}
