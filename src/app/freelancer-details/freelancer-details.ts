import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  ChartColumnBig,
  CircleCheckBig,
  Languages,
  LocateFixedIcon,
  LucideAngularModule,
  Mail,
  NotebookText,
  Phone,
  Star,
  Target,
  VenusAndMars,
} from 'lucide-angular';
import { ReviewFreelancer } from '../review-freelancer/review-freelancer';
import axios from 'axios';
import { CommonModule } from '@angular/common';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-freelancer-details',
  imports: [LucideAngularModule, ReviewFreelancer, CommonModule],
  templateUrl: './freelancer-details.html',
  styleUrl: './freelancer-details.css',
})
export class FreelancerDetails implements OnInit {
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

  profile: any = null; // perfil individual
  id!: number;

  constructor(private route: ActivatedRoute) {}

  async ngOnInit(): Promise<void> {
    // 🔹 Obtener el ID de la URL
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Freelancer ID:', this.id);

    // 🔹 Hacer la solicitud dinámica con el ID
    try {
      const response = await axios.get(`${environment.apiUrl}/api/ms-profiles/profile/${this.id}`);
      this.profile = response.data;
      console.log('Perfil cargado:', this.profile);
    } catch (error) {
      console.error('Error al obtener el perfil:', error);
    }
  }

  // Método helper para obtener iniciales
  getInitials(name: string): string {
    return name ? name.charAt(0).toUpperCase() : '?';
  }
}
