import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileEditCombo } from './profile-edit-combo';

describe('ProfileEditCombo', () => {
  let component: ProfileEditCombo;
  let fixture: ComponentFixture<ProfileEditCombo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileEditCombo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileEditCombo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
