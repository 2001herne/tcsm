import {
  afterEveryRender,
  afterNextRender,
  ChangeDetectorRef,
  Component,
  ElementRef,
  input,
  QueryList,
  ViewChildren
} from '@angular/core';
import {BreadcrumbService} from '../../Service/breadcrumb-service';
import {NavbarService} from '../../Service/navbar-service';
import {ProfileService} from '../../Service/profile-service';
import {Profile} from '../../model/Profile';
import {Router} from '@angular/router';
import {ValidButtonNames} from '../../model/Button';

@Component({
  selector: 'app-profile-edit',
  imports: [],
  templateUrl: './profile-edit.html',
  styleUrl: './profile-edit.scss',
})
export class ProfileEdit {

  profileId = input.required<string>()
  protected profile!: Profile;
  protected selected : number = 0;
  protected selectStart = 0;
  protected selectEnd = 4;
  protected readonly ValidButtonNames = ValidButtonNames;

  @ViewChildren('key') private keys!: QueryList<ElementRef>;
  @ViewChildren('mappingOutput') private outputs!: QueryList<ElementRef<HTMLDivElement>>
  protected computedWidth: string = '20%';

  constructor(private breadcrumbService: BreadcrumbService,
              private navbarService: NavbarService,
              private profileService: ProfileService,
              private router: Router,
              private changeDetectorRef: ChangeDetectorRef) {
    afterEveryRender(() => {
      this.computeWidth()
      this.computeFades()
    })
    afterNextRender(() => {
      this.computeWidth()
      this.computeFades()
      this.changeDetectorRef.detectChanges()
    })
  }

  private computeFades() {
    for (let output of this.outputs) {
      if (output.nativeElement.scrollWidth != output.nativeElement.clientWidth) {
        output.nativeElement.classList.add("OverflowClassFade")
      }
    }
  }

  private computeWidth() {
    let keyWidth = this.keys.map((key) => {
      let element = key.nativeElement as HTMLElement;
      return element.offsetWidth
    })
      .reduce((prev, current) => Math.max(prev, current))

    this.computedWidth = `calc(${keyWidth}px + 1rem)`;
  }

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.profileId()) as Profile
    this.navbarService.setNavbar([
      {
        key: ["ESC"],
        hint: 'Back',
        actions: [{
          keyname: 'Escape',
          callback: () => {this.router.navigate(["Application", "ProfileSelect"])}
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
        key: ["R"],
        hint: 'Rename',
        actions: [{
          keyname: 'r',
          callback: () => {this.router.navigate(["Application", "ProfileRename", this.profile.id])}
        }]
      }, {
        key: ["Enter"],
        hint: 'Select Mapping',
        actions: [{
          keyname: 'Enter',
          callback: () => {this.router.navigate([
              "Application",
              "ProfileEditSequence",
              this.profile.id, ValidButtonNames[this.selected]
          ])}
        }]
      }
    ])
    this.breadcrumbService
      .emitBreadcrumbs([{
        text: this.profile.name
      }, {
        text: "Edit",
      }])
  }

  select(index: number) {
    if (index >= 0 && index < ValidButtonNames.length) {
      this.selected = index
      this.selectStart = index <= 2 ? 0 : this.selected - 2
      this.selectEnd = Math.max(this.selected + 2, 4)
    }
  }


}
