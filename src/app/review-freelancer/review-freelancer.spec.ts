import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewFreelancer } from './review-freelancer';

describe('ReviewFreelancer', () => {
  let component: ReviewFreelancer;
  let fixture: ComponentFixture<ReviewFreelancer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewFreelancer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewFreelancer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
