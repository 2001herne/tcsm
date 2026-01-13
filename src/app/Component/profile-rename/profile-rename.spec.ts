import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileRename } from './profile-rename';

describe('ProfileRename', () => {
  let component: ProfileRename;
  let fixture: ComponentFixture<ProfileRename>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileRename]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileRename);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
