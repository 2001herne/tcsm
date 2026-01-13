import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileLoaded } from './profile-loaded';

describe('ProfileLoaded', () => {
  let component: ProfileLoaded;
  let fixture: ComponentFixture<ProfileLoaded>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileLoaded]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileLoaded);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
