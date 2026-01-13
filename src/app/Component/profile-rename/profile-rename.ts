import {Component, effect, input, ViewChild} from '@angular/core';
import {Profile} from '../../model/Profile';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {NavbarService} from '../../Service/navbar-service';
import {ProfileService} from '../../Service/profile-service';
import {Router} from '@angular/router';
import {OnscreenKeyboard} from '../onscreen-keyboard/onscreen-keyboard';
import {TextDisplay} from '../text-display/text-display';

@Component({
  selector: 'app-profile-rename',
  imports: [
    OnscreenKeyboard,
    TextDisplay
  ],
  templateUrl: './profile-rename.html',
  styleUrl: './profile-rename.scss',
})
export class ProfileRename {
  profileId = input.required<string>();
  protected profile!: Profile

  @ViewChild(OnscreenKeyboard) keyboard!: OnscreenKeyboard;

  protected textToDisplay = "";
  addChar(key: string) {
    this.textToDisplay += key;
  }

  backspace() {
    this.textToDisplay = this.textToDisplay.slice(0, -1)
  }

  confirm() {
    this.profile.name = this.textToDisplay
    this.profileService.writeProfile(this.profile)
    this.router.navigate(["Application", "ProfileEdit", this.profile.id])
  }

  constructor(private breadcrumbService: BreadcrumbService,
              private navbarService: NavbarService,
              private profileService: ProfileService,
              private router: Router) {
  }

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.profileId()) as Profile
    this.breadcrumbService.emitBreadcrumbs([{
      text: this.profile.name
    }, {
      text: 'Rename'
    }])
    this.navbarService.setNavbar([{
      key: ["ESC"],
      hint: 'Back',
      actions: [{
        keyname: "Escape",
        callback: () => {
          this.router.navigate(["Application", "ProfileSelect"])
        }
      }]
    }, {
      key: ["UP", "DOWN", "LEFT", "RIGHT"],
      hint: 'Navigate',
      actions: [{
        keyname: "ArrowUp",
        callback: () => {this.keyboard.up()}
      },{
        keyname: "ArrowDown",
        callback: () => {this.keyboard.down()}
      }, {
        keyname: "ArrowLeft",
        callback: () => { this.keyboard.left()}
      }, {
        keyname: "ArrowRight",
        callback: () => { this.keyboard.right()}
      }]
    }, {
      key: ["ENTER"],
      hint: "Select",
      actions: [{
        keyname: "Enter",
        callback: () => {this.keyboard.processKeypress()}
      }]
    }])
  }
}
