import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-body',
  standalone: true,

  imports: [ CommonModule, FormsModule],

  templateUrl: './body.html',
  styleUrl: './body.css'
})
export class BodyComponent {

  studentName: string = '';

  // temp data --> in RAM
  students: string[] = ['Samir', 'Ali','Sara', 'Mona', 'Omar'];

  addStudent(): void {
    if (this.studentName.trim()) {
      this.students.push(this.studentName);
      this.studentName = '';
    }
  }

  deleteStudent(index: number): void 
  {  
    this.students.splice(index, 1);
  }
  
}