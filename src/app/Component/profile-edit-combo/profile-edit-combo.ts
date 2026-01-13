import {Component, input} from '@angular/core';
import {Button, Sequence} from '../../model/Button';
import {Profile} from '../../model/Profile';
import {ProfileService} from '../../Service/profile-service';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {NavbarService} from '../../Service/navbar-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-profile-edit-combo',
  imports: [],
  templateUrl: './profile-edit-combo.html',
  styleUrl: './profile-edit-combo.scss',
})
export class ProfileEditCombo {

  protected profileId = input.required<string>()
  protected mappingName = input.required<Button>()
  protected comboIndex = input.required<number>()

  protected profile!: Profile
  protected selected: number = 0
  protected selectStart: number = 0;
  protected selectEnd = 4

  protected getComboButtons() {
    return (this.profile.buttons[this.mappingName()] as Sequence)[this.comboIndex()].mapping
  }

  constructor(private profileService: ProfileService,
              private breadcrumbService: BreadcrumbService,
              private navbarService: NavbarService,
              private router: Router) {
  }

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.profileId()) as Profile
    this.breadcrumbService.emitBreadcrumbs([{
      text: this.profile.name
    }, {
      text: 'Edit'
    }, {
      text: this.mappingName()
    }, {
      text: String(this.comboIndex())
    }])
    this.select(0)
  }


  select(index: number) {
    if (index >= 0 && index <= this.getComboButtons().length) {
      this.selected = index
      this.selectStart = index <= 2 ? 0 : this.selected - 2
      this.selectEnd = Math.max(this.selected + 2, 4)

      if (this.selected < this.getComboButtons().length) {
        this.navbarService.setNavbar([{
          key: ["ESC"],
          hint: 'Back',
          actions: [{
            keyname: 'Escape',
            callback: () => {
              //this.profileService.writeProfile(this.profile)
              this.router.navigate([
                "Application",
                "ProfileEditSequence",
                this.profile.id,
                this.mappingName()
              ])
            }
          }]
        }, {
          key: ["UP", "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => this.select(this.selected - 1)
          }, {
            keyname: "ArrowDown",
            callback: () => this.select(this.selected + 1)
          }]
        }, {
          key: ["DEL"],
          hint: 'Delete',
          actions: [{
            keyname: 'Delete',
            callback: () => {
              this.getComboButtons().splice(this.selected, 1)
              console.log(this.getComboButtons())
              console.log(this.selected)
              this.select(this.selected)
            }
          }]
        }, {
          key: ["Enter"],
          hint: 'Change',
          actions: [{
            keyname: 'Enter',
            callback: () => this.router.navigate([
              "Application",
              "ProfileSelectButton",
              this.profile.id,
              this.mappingName(),
              this.comboIndex(),
              this.selected
            ])
          }]
        }])
      } else {
        this.navbarService.setNavbar([{
          key: ["ESC"],
          hint: 'Back',
          actions: [{
            keyname: 'Escape',
            callback: () => {
              this.profileService.writeProfile(this.profile)
              this.router.navigate([
                "Application",
                "ProfileEditSequence",
                this.profile.id,
                this.mappingName()
              ])
            }
          }]
        }, {
          key: ["UP", "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => this.select(this.selected - 1)
          }, {
            keyname: "ArrowDown",
            callback: () => this.select(this.selected + 1)
          }]
        }, {
          key: ["Enter"],
          hint: "Add Button",
          actions: [{
            keyname: 'Enter',
            callback: () => this.router.navigate([
              "Application",
              "ProfileSelectButton",
              this.profile.id,
              this.mappingName(),
              this.comboIndex(),
              this.selected
            ])
          }]
        }])
      }
    }
  }
}
