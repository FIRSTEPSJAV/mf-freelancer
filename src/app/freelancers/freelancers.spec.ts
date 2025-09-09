import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Freelancers } from './freelancers';

describe('Freelancers', () => {
  let component: Freelancers;
  let fixture: ComponentFixture<Freelancers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Freelancers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Freelancers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
