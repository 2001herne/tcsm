import {Component, ViewChild, ViewRef} from '@angular/core';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {NavbarService} from '../../Service/navbar-service';
import {Router} from '@angular/router';
import {OnscreenKeyboard} from '../onscreen-keyboard/onscreen-keyboard';
import {TextDisplay} from '../text-display/text-display';
import {ProfileService} from '../../Service/profile-service';

@Component({
  selector: 'app-profile-create',
  imports: [
    OnscreenKeyboard,
    TextDisplay,
  ],
  templateUrl: './profile-create.html',
  styleUrl: './profile-create.scss',
})
export class ProfileCreate {
  @ViewChild(OnscreenKeyboard) keyboard!: OnscreenKeyboard;

  protected textToDisplay = "";
  addChar(key: string) {
    this.textToDisplay += key;
  }

  backspace() {
    this.textToDisplay = this.textToDisplay.slice(0, -1)
  }

  confirm() {
    let profileID = this.profileService.createNew(this.textToDisplay)
    this.router.navigate(["Application", "ProfileEdit", profileID])
  }

  constructor(private breadcrumbService: BreadcrumbService,
              private navbarService: NavbarService,
              private profileService: ProfileService,
              private router: Router) {
    breadcrumbService.emitBreadcrumbs([{
      text: 'Profile'
    }, {
      text: 'New...'
    }])
    navbarService.setNavbar([{
      key: ["ESC"],
      hint: 'Back',
      actions: [{
        keyname: "Escape",
        callback: () => {
          router.navigate(["Application", "ProfileSelect"])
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
