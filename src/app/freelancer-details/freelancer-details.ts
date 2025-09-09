import { Component } from '@angular/core';
import { ChartColumnBig, CircleCheckBig, Languages, LocateFixedIcon, LucideAngularModule, Mail, NotebookText, Phone, Star, Target, VenusAndMars } from 'lucide-angular';
import { ReviewFreelancer } from '../review-freelancer/review-freelancer';

@Component({
  selector: 'app-freelancer-details',
  imports: [LucideAngularModule, ReviewFreelancer],
  templateUrl: './freelancer-details.html',
  styleUrl: './freelancer-details.css'
})
export class FreelancerDetails {
  readonly Star = Star;
  readonly Location = LocateFixedIcon;
  readonly Languages = Languages;
  readonly Gender = VenusAndMars;
  readonly Email = Mail;
  readonly Phone = Phone;
  readonly Target = Target;
  readonly Stats = ChartColumnBig;
  readonly Completed = CircleCheckBig;
  readonly Queue = NotebookText;

}
