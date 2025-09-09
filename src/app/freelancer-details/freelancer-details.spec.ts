import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreelancerDetails } from './freelancer-details';

describe('FreelancerDetails', () => {
  let component: FreelancerDetails;
  let fixture: ComponentFixture<FreelancerDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreelancerDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreelancerDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
