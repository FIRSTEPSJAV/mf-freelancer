import { Component } from '@angular/core';
import { LucideAngularModule, Star } from 'lucide-angular';

@Component({
  selector: 'app-freelancer-card',
  imports: [LucideAngularModule],
  templateUrl: './freelancer-card.html',
  styleUrl: './freelancer-card.css'
})
export class FreelancerCard {
  readonly Star = Star;

}
