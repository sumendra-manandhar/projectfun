import { Component } from '@angular/core';
import { InputFieldComponent } from './../../form/input/input-field.component';
import { ModalService } from '../../../services/modal.service';

import { ModalComponent } from '../../ui/modal/modal.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-user-meta-card',
  imports: [
    ModalComponent,
    InputFieldComponent,
    ButtonComponent
],
  templateUrl: './user-meta-card.component.html',
  styles: ``
})
export class UserMetaCardComponent {

  constructor(public modal: ModalService) {}

  isOpen = false;
  openModal() { this.isOpen = true; }
  closeModal() { this.isOpen = false; }

  // Example user data (could be made dynamic)
  user = {
  firstName: 'Sumendra',
  lastName: 'Manandhar',
  role: 'Project Manager / Full Stack Developer',
  location: 'Kathmandu, Nepal',
  avatar: '/images/user/sumendra.jpg', // update with your real image path
  social: {
    facebook: '', // add if you want
    x: '', // optional
    linkedin: '', // highly recommended to add
    instagram: '', // optional (maybe your FPV content account)
    youtube: '', // for your FPV channel (important)
  },
  email: 'your-email@example.com', // replace
  phone: '', // optional
  bio: 'Project Manager and Full Stack Developer specializing in Next.js, Flask, and system design. Passionate about FPV drones, content creation, and building scalable applications.',
};
  handleSave() {
    // Handle save logic here
    console.log('Saving changes...');
    this.modal.closeModal();
  }
}
