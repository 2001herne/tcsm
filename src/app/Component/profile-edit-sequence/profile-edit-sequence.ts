import {Component, input} from '@angular/core';
import {Button, Chord, Sequence, ValidButtonNames} from '../../model/Button';
import {ProfileService} from '../../Service/profile-service';
import {Profile} from '../../model/Profile';
import {NavbarService} from '../../Service/navbar-service';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-profile-edit-sequence',
  imports: [],
  templateUrl: './profile-edit-sequence.html',
  styleUrl: './profile-edit-sequence.scss',
})
export class ProfileEditSequence {

  protected profileId = input.required<string>();
  protected mappingName = input.required<Button>()

  private profile!: Profile

  protected selected : number = 0;
  protected selectStart = 0;
  protected selectEnd = 6;

  constructor(private profileService: ProfileService,
              private breadcrumbService: BreadcrumbService,
              private navbarService: NavbarService,
              private router: Router) {}

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.profileId()) as Profile;
    this.breadcrumbService.emitBreadcrumbs([{
      text: this.profile.name
    }, {
      text: "Edit"
    }, {
      text: this.mappingName()
    }])
    this.select(0)
  }

  getProfileMappings(): Sequence {
    return this.profile.buttons[this.mappingName()] ??= [{
      mapping: [this.mappingName()],
      delayMs: 1000
    }]
  }

  select(index: number) {
    if (index >= 0 && index <= this.getProfileMappings().length * 2) {
      this.selected = index
      this.selectStart = index <= 2 ? 0 : this.selected - 5
      this.selectEnd = Math.max(this.selected + 2, 6)

      if (this.selected === this.getProfileMappings().length * 2) {
        this.navbarService.setNavbar([{
          key: ["Esc"],
          hint: 'Back',
          actions: [{
            keyname: 'Escape',
            callback: () => {
              this.profileService.writeProfile(this.profile)
              this.router.navigate(["Application", "ProfileEdit", this.profile.id])
            }
          }]
        }, {
          key: ['UP', "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => {
              console.log("up")
              this.select(this.selected - 1)
            }
          }, {
            keyname: 'ArrowDown',
            callback: () => {
              console.log("down")
              this.select(this.selected + 1)
            }
          }]
        }, {
          key: ["Enter"],
          hint: 'Add to Sequence',
          actions: [{
            keyname: 'Enter',
            callback: () => {
              this.getProfileMappings().push({
                mapping: [],
                delayMs: 1000
              })
              this.profileService.writeProfile(this.profile)
              this.router.navigate([
                "Application",
                "ProfileEditCombo",
                this.profile.id,
                this.mappingName(),
                this.getProfileMappings().length - 1
              ])
            }
          }]
        }])
      } else if (this.selected % 2 === 0) {
        this.navbarService.setNavbar([{
          key: ["Esc"],
          hint: 'Back',
          actions: [{
            keyname: 'Escape',
            callback: () => {
              this.profileService.writeProfile(this.profile)
              this.router.navigate(["Application", "ProfileEdit", this.profile.id])
            }
          }]
        }, {
          key: ['UP', "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => {
              console.log("up")
              this.select(this.selected - 1)
            }
          }, {
            keyname: 'ArrowDown',
            callback: () => {
              console.log("down")
              this.select(this.selected + 1)
            }
          }]
        }, {
          key: ["DEL"],
          hint: 'Delete',
          actions: [{
            keyname: 'Delete',
            callback: () => {
              this.getProfileMappings().splice(Math.floor(this.selected / 2), 1)
              this.profileService.writeProfile(this.profile)
              this.select(this.selected)
            }
          }]
        }, {
          key: ["Enter"],
          hint: 'Edit Combo Mapping',
          actions: [{
            keyname: 'Enter',
            callback: () => {this.router.navigate([
              "Application",
              "ProfileEditCombo",
              this.profile.id,
              this.mappingName(),
              Math.floor(this.selected / 2)
            ])}
          }]
        }])
      } else {
        this.navbarService.setNavbar([{
          key: ["Esc"],
          hint: 'Back',
          actions: [{
            keyname: 'Escape',
            callback: () => {
              this.profileService.writeProfile(this.profile)
              this.router.navigate(["Application", "ProfileEdit", this.profile.id])
            }
          }]
        }, {
          key: ['UP', "DOWN"],
          hint: 'Navigate',
          actions: [{
            keyname: 'ArrowUp',
            callback: () => {
              console.log("up")
              this.select(this.selected - 1)
            }
          }, {
            keyname: 'ArrowDown',
            callback: () => {
              console.log("down")
              this.select(this.selected + 1)
            }
          }]
        }, {
          key: ["LEFT", "RIGHT"],
          hint: 'Decrease/Increase delay',
          actions: [{
            keyname: 'ArrowLeft',
            callback: () => {
              let mapping = this.getProfileMappings()
              let delay = mapping[(this.selected - 1)/2].delayMs
              mapping[(this.selected -1) / 2].delayMs = Math.max(0, delay - 50);
              this.profile.buttons[this.mappingName()] = mapping
            }
          }, {
            keyname: 'ArrowRight',
            callback: () => {
              let mapping = this.getProfileMappings()
              mapping[(this.selected - 1)/2].delayMs += 50
              this.profile.buttons[this.mappingName()] = mapping
            }
          }]
        }])
      }
    }
  }
}
