import { Component } from '@angular/core';
import { ProfileComponent } from "../profile/profile.component";
import { ExperienceComponent } from "../experience/experience.component";
import { EducationComponent } from "../education/education.component";
import { SkillsComponent } from "../skills/skills.component";
import { CertificationsComponent } from "../certifications/certifications.component";

@Component({
  selector: 'app-content',
  imports: [ProfileComponent, ExperienceComponent, EducationComponent, SkillsComponent, CertificationsComponent],
  templateUrl: './content.component.html',
  styleUrl: './content.component.css'
})
export class ContentComponent {

}
