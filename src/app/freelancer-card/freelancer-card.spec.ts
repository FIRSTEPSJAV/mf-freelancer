import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreelancerCard } from './freelancer-card';

describe('FreelancerCard', () => {
  let component: FreelancerCard;
  let fixture: ComponentFixture<FreelancerCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreelancerCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreelancerCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
