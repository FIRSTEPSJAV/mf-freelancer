import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { ArrowDown, LucideAngularModule, Plus, Search } from 'lucide-angular';
import { FreelancerCard } from '../freelancer-card/freelancer-card';
import { CommonModule } from '@angular/common';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-freelancers',
  imports: [LucideAngularModule, FreelancerCard, CommonModule],
  templateUrl: './freelancers.html',
  styleUrl: './freelancers.css'
})
export class Freelancers implements OnInit {
  readonly Search = Search;
  readonly Plus = Plus;
  readonly ArrowDown = ArrowDown;

  profiles: any[] = []; // Aquí se almacenan los freelancers obtenidos

  async ngOnInit(): Promise<void> {
    try {
      const response = await axios.get(`${environment.apiUrl}/api/ms-profiles/profile/all`);
      this.profiles = response.data;
      console.log('Perfiles cargados:', this.profiles);
    } catch (error) {
      console.error('Error al obtener los perfiles:', error);
    }
  }
}
