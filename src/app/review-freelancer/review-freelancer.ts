import { Component } from '@angular/core';
import { LucideAngularModule, Star } from 'lucide-angular';

@Component({
  selector: 'app-review-freelancer',
  imports: [LucideAngularModule],
  templateUrl: './review-freelancer.html',
  styleUrl: './review-freelancer.css',
})
export class ReviewFreelancer {
  readonly Star = Star;
}
