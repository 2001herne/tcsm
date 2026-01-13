import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileButtonSelect } from './profile-button-select';

describe('ProfileButtonSelect', () => {
  let component: ProfileButtonSelect;
  let fixture: ComponentFixture<ProfileButtonSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileButtonSelect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileButtonSelect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
