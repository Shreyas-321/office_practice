import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../Service/student';
import { FormGroup, FormControl } from '@angular/forms';
import { Student } from '../../Models/student';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.html',
  standalone: false,
  styleUrls: ['./student-list.css']

})
export class StudentList implements OnInit {

  students: Student[] = [];
  filteredStudents: Student[] = [];

  searchForm!: FormGroup;
  



  constructor(private studentService: StudentService) {

this.searchForm = new FormGroup({
      searchTerm: new FormControl('')
    });

    this.searchForm.get('searchTerm')?.valueChanges.subscribe(term => {
      this.filterStudents(term);
    });
    this.loadStudents();
      this.studentService.log();
  }
  ngOnInit(): void { 
  }


  loadStudents(): void {
    this.students = this.studentService.getAll();
    this.filteredStudents = [...this.students];
    this.sortStudents();
  }

  filterStudents(term: string): void {
    const lowerTerm = term.toLowerCase();
    this.filteredStudents = [...this.students]
      .filter(s => s.usn.toLowerCase().includes(lowerTerm));
    this.sortStudents();
  }

  sortStudents(): void {
    this.filteredStudents.sort((a, b) => a.usn.localeCompare(b.usn));
  }

  deleteStudent(usn: string): void {
    this.studentService.remove(usn);
    this.loadStudents();
  }
}