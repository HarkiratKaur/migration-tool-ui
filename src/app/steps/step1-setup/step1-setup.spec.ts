import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Step1SetupComponent } from './step1-setup';

describe('Step1Setup', () => {
  let component: Step1SetupComponent;
  let fixture: ComponentFixture<Step1SetupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Step1SetupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Step1SetupComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
