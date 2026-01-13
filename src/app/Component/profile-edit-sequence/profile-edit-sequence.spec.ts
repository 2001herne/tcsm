import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileEditSequence } from './profile-edit-sequence';

describe('ProfileEditSequence', () => {
  let component: ProfileEditSequence;
  let fixture: ComponentFixture<ProfileEditSequence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileEditSequence]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileEditSequence);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
