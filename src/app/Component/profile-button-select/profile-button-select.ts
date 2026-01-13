import {Component, input} from '@angular/core';
import {Button, Sequence, ValidButtonNames} from '../../model/Button';
import {ProfileService} from '../../Service/profile-service';
import {NavbarService} from '../../Service/navbar-service';
import {Router} from '@angular/router';
import {Profile} from '../../model/Profile';

@Component({
  selector: 'app-profile-button-select',
  imports: [],
  templateUrl: './profile-button-select.html',
  styleUrl: './profile-button-select.scss',
})
export class ProfileButtonSelect {

  protected profileId = input.required<string>()
  protected mappingName = input.required<Button>()
  protected comboIndex = input.required<number>()
  protected comboInternalIndex = input.required<number>()

  protected selected: number = 0
  protected selectStart = 0;
  protected selectEnd = 5

  protected readonly ValidButtonNames = ValidButtonNames;

  private profile!: Profile

  constructor(private profileService: ProfileService,
              private navbarService: NavbarService,
              private router: Router) {
  }

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.profileId()) as Profile

    this.navbarService.setNavbar([{
      key: ["ESC"],
      hint: 'Back',
      actions: [{
        keyname: 'Escape',
        callback: () => this.router.navigate([
          "Application",
          "ProfileEditCombo",
          this.profile.id,
          this.mappingName(),
          this.comboIndex()
        ])
      }]
    }, {
      key: ["UP", "DOWN"],
      hint: 'Navigate',
      actions: [{
        keyname: "ArrowUp",
        callback: () => this.select(this.selected - 1)
      }, {
        keyname: "ArrowDown",
        callback: () => this.select(this.selected + 1)
      }]
    }, {
      key: ["Enter"],
      hint: 'Select',
      actions: [{
        keyname: 'Enter',
        callback: () => {
          let comboArray = (this.profile.buttons[this.mappingName()] as Sequence)[this.comboIndex()].mapping
          if (this.comboInternalIndex() < comboArray.length) {
            comboArray[this.comboInternalIndex()] = ValidButtonNames[this.selected]
          } else {
            comboArray.push(ValidButtonNames[this.selected])
          }
          this.router.navigate([
            "Application",
            "ProfileEditCombo",
            this.profile.id,
            this.mappingName(),
            this.comboIndex()
          ])
        }
      }]
    }])
  }

  select(index: number) {
    if (index >= 0 && index < ValidButtonNames.length) {
      this.selected = index
      this.selectStart = index <= 2 ? 0 : this.selected - 3
      this.selectEnd = Math.max(this.selected + 2, 5)
    }
  }
}
