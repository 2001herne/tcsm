import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavInfo } from './nav-info';

describe('NavInfo', () => {
  let component: NavInfo;
  let fixture: ComponentFixture<NavInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
