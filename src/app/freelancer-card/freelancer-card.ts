import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Star } from 'lucide-angular';

@Component({
  selector: 'app-freelancer-card',
  imports: [LucideAngularModule, CommonModule, RouterModule],
  templateUrl: './freelancer-card.html',
  styleUrl: './freelancer-card.css',
})
export class FreelancerCard {
  readonly Star = Star;

  @Input() profile: any;
}
