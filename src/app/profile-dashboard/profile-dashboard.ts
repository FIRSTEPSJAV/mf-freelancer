import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BookAIcon, Briefcase, Calendar, HandIcon, LucideAngularModule, WholeWordIcon } from 'lucide-angular';

@Component({
  selector: 'app-profile-dashboard',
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

  constructor(private sanitizer: DomSanitizer) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const unsafeUrl = e.target.result as string;
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(unsafeUrl);
      };
      reader.readAsDataURL(file);
    }
  }
}
