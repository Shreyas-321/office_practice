import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../Service/student';
import { Student } from '../../Models/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.html',
  standalone: false,
  styleUrls: ['./student-form.css']
})
export class StudentForm {

  studentForm!: FormGroup;
  editMode = false;
  currentUsn: string | null = null;
  branches: string[] = ['CSE', 'ECE', 'ME', 'CE', 'EE', 'AE'];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.studentForm = this.fb.group({
      usn: ['', Validators.required],
      name: ['', Validators.required],
      branch: ['', Validators.required],
      phonenumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cgpa: ['', [Validators.required, Validators.min(0), Validators.max(10)]]
    });

    this.currentUsn = this.route.snapshot.paramMap.get('usn');
    if (this.currentUsn) {
      const student = this.studentService.getByUsn(this.currentUsn);
      if (student) {
        this.editMode = true;
        this.studentForm.patchValue(student);
      }
    }
    this.studentService.log();
  }


  onSubmit(): void {
    if (this.studentForm.valid) {
      const student: Student = this.studentForm.value;
      if (this.editMode) {
        this.studentService.updateStudent(student); // Update existing
      } else {
        this.studentService.addStudent(student); // Add new
      }
      this.studentForm.reset();
      this.router.navigate(['/student/list']);
    }
  }
  // show = false;
  // reveal() {
  //   // simulate dynamic creation; element will be added after 1.5s
  //   setTimeout(() => this.show = true, 1500);
  // }
}