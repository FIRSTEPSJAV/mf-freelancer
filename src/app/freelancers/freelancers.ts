import { Component } from '@angular/core';
import {ArrowDown, LucideAngularModule, Plus, Search} from "lucide-angular"
import { FreelancerCard } from '../freelancer-card/freelancer-card';

@Component({
  selector: 'app-freelancers',
  imports: [LucideAngularModule, FreelancerCard],
  templateUrl: './freelancers.html',
  styleUrl: './freelancers.css'
})
export class Freelancers {
readonly Search = Search;
  readonly Plus = Plus;
  readonly ArrowDown = ArrowDown;
}
