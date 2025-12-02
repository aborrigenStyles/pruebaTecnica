import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-profile-dialog',
  standalone: true,
  templateUrl: './edit-profile-dialog.component.html',
  styleUrls: ['./edit-profile-dialog.component.scss']
})
export class EditProfileDialogComponent {

  constructor(
    private dialogRef: MatDialogRef<EditProfileDialogComponent>
  ) {}

  accept() {
    this.dialogRef.close(true);  // devuelve true → activar edit mode
  }

  cancel() {
    this.dialogRef.close(false); // devuelve false → desactivar edit mode
  }
}
