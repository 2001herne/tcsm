import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Applicaton } from './applicaton';

describe('Applicaton', () => {
  let component: Applicaton;
  let fixture: ComponentFixture<Applicaton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Applicaton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Applicaton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
