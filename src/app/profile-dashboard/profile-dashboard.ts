import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import axios from 'axios';
import { BookAIcon, Briefcase, Calendar, HandIcon, LucideAngularModule, WholeWordIcon } from 'lucide-angular';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-profile-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './profile-dashboard.html',
  styleUrl: './profile-dashboard.css',
})
export class ProfileDashboard {
  readonly CalendarIcon = Calendar;
  readonly BookIcon = BookAIcon;
  readonly JobIcon = Briefcase;
  readonly PlaceIcon = WholeWordIcon;
  readonly SkillsIcon = HandIcon;

  pdfUrl: SafeResourceUrl | null = null;
  selectedFile: File | null = null;
  isUploading: boolean = false;

  constructor(private sanitizer: DomSanitizer) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      this.selectedFile = file;

      // Mostrar PDF en pantalla
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const unsafeUrl = e.target.result as string;
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(unsafeUrl);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Por favor selecciona un archivo PDF válido.');
    }
  }

  async uploadCV() {
    if (!this.selectedFile) {
      alert('Por favor selecciona un archivo PDF primero.');
      return;
    }

    console.log("Doing CV")
    const token = localStorage.getItem('freelancerToken'); // Recuperar token
    if (!token) {
      alert('Token no encontrado en localStorage');
      return;
    }

    this.isUploading = true;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    try {
      const response = await axios.post(
        `${environment.apiUrl}/api/ms-profiles/profile/upload-cv`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response);

      console.log('✅ CV subido correctamente:', response.data);
      alert('CV subido exitosamente');
    } catch (error: any) {
      console.error('❌ Error al subir el CV:', error);
      alert('Error al subir el CV');
    } finally {
      this.isUploading = false;
    }
  }
}