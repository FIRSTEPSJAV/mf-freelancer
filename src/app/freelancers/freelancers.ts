import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { ArrowDown, LucideAngularModule, Plus, Search } from 'lucide-angular';
import { FreelancerCard } from '../freelancer-card/freelancer-card';
import { CommonModule } from '@angular/common';
import { environment } from '../../environments/environment';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-freelancers',
  standalone: true,
  imports: [LucideAngularModule, FreelancerCard, CommonModule, FormsModule],
  templateUrl: './freelancers.html',
  styleUrl: './freelancers.css'
})
export class Freelancers implements OnInit {
  readonly Search = Search;
  readonly Plus = Plus;
  readonly ArrowDown = ArrowDown;

  profiles: any[] = []; // Todos los freelancers
  filteredProfiles: any[] = []; // Freelancers filtrados
  
  // Filtros
  searchTerm: string = '';
  selectedSkills: string[] = [];
  selectedProficiency: string = '';
  selectedLocation: string = '';
  selectedLanguage: string = '';
  sortBy: string = 'name';
  
  // Opciones para filtros
  allSkills: string[] = [];
  allLocations: string[] = [];
  allLanguages: string[] = [];
  proficiencyLevels: string[] = ['Principiante', 'Intermedio', 'Avanzado'];

  // Control para filtros móviles
  showMobileFilters: boolean = false;

  async ngOnInit(): Promise<void> {
    try {
      const response = await axios.get(`${environment.apiUrl}/api/ms-profiles/profile/all`);
      this.profiles = response.data;
      this.filteredProfiles = [...this.profiles];
      this.extractFilterOptions();
      console.log('Perfiles cargados:', this.profiles);
    } catch (error) {
      console.error('Error al obtener los perfiles:', error);
    }
  }

  private extractFilterOptions() {
    // Extraer habilidades únicas de todos los perfiles
    const skillsSet = new Set<string>();
    this.profiles.forEach(profile => {
      if (profile.skills) {
        profile.skills.forEach((skill: any) => {
          skillsSet.add(skill.name);
        });
      }
    });
    this.allSkills = Array.from(skillsSet).sort();

    // Extraer ubicaciones únicas de las experiencias
    const locationsSet = new Set<string>();
    this.profiles.forEach(profile => {
      if (profile.experiences) {
        profile.experiences.forEach((exp: any) => {
          if (exp.location && exp.location.trim()) {
            locationsSet.add(exp.location);
          }
        });
      }
    });
    this.allLocations = Array.from(locationsSet).sort();

    // Extraer idiomas únicos
    const languagesSet = new Set<string>();
    this.profiles.forEach(profile => {
      if (profile.languages) {
        profile.languages.forEach((lang: any) => {
          languagesSet.add(lang.name);
        });
      }
    });
    this.allLanguages = Array.from(languagesSet).sort();
  }

  applyFilters() {
    this.filteredProfiles = this.profiles.filter(profile => {
      // Filtro por búsqueda
      const matchesSearch = !this.searchTerm || 
        profile.user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        profile.user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        this.checkSkillsSearch(profile, this.searchTerm);

      // Filtro por habilidades
      const matchesSkills = this.selectedSkills.length === 0 || 
        this.selectedSkills.every(skill => 
          profile.skills?.some((s: any) => s.name === skill)
        );

      // Filtro por nivel de proficiencia
      const matchesProficiency = !this.selectedProficiency ||
        profile.skills?.some((skill: any) => skill.proficiency === this.selectedProficiency);

      // Filtro por ubicación
      const matchesLocation = !this.selectedLocation ||
        profile.experiences?.some((exp: any) => exp.location === this.selectedLocation);

      // Filtro por idioma
      const matchesLanguage = !this.selectedLanguage ||
        profile.languages?.some((lang: any) => lang.name === this.selectedLanguage);

      return matchesSearch && matchesSkills && matchesProficiency && matchesLocation && matchesLanguage;
    });

    this.sortProfiles();
  }

  private checkSkillsSearch(profile: any, searchTerm: string): boolean {
    if (!profile.skills) return false;
    return profile.skills.some((skill: any) => 
      skill.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  private sortProfiles() {
    switch (this.sortBy) {
      case 'name':
        this.filteredProfiles.sort((a, b) => a.user.name.localeCompare(b.user.name));
        break;
      case 'experience':
        this.filteredProfiles.sort((a, b) => (b.experiences?.length || 0) - (a.experiences?.length || 0));
        break;
      case 'skills':
        this.filteredProfiles.sort((a, b) => (b.skills?.length || 0) - (a.skills?.length || 0));
        break;
      case 'newest':
        this.filteredProfiles.sort((a, b) => new Date(b.user.registrationTime).getTime() - new Date(a.user.registrationTime).getTime());
        break;
    }
  }

  onSkillToggle(skill: string) {
    const index = this.selectedSkills.indexOf(skill);
    if (index > -1) {
      this.selectedSkills.splice(index, 1);
    } else {
      this.selectedSkills.push(skill);
    }
    this.applyFilters();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedSkills = [];
    this.selectedProficiency = '';
    this.selectedLocation = '';
    this.selectedLanguage = '';
    this.sortBy = 'name';
    this.filteredProfiles = [...this.profiles];
    this.showMobileFilters = false;
  }

  onSearch() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.applyFilters();
  }

  toggleMobileFilters() {
    this.showMobileFilters = !this.showMobileFilters;
  }

  getSkillCount(skill: string): number {
    return this.profiles.filter(profile => 
      profile.skills?.some((s: any) => s.name === skill)
    ).length;
  }
}