import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForSwitchTabComponent } from './for-switch-tab.component';

describe('ForSwitchTabComponent', () => {
  let component: ForSwitchTabComponent;
  let fixture: ComponentFixture<ForSwitchTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForSwitchTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForSwitchTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
