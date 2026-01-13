import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnscreenKeyboard } from './onscreen-keyboard';

describe('OnscreenKeyboard', () => {
  let component: OnscreenKeyboard;
  let fixture: ComponentFixture<OnscreenKeyboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnscreenKeyboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnscreenKeyboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
