import { Injectable } from '@angular/core';
import { Student as studentmodel } from '../Models/student';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  count: number = 0;
  private studentlist: studentmodel[] = [
    {
      usn:'1NH21CS225',
      name:'Alice',
      branch:'CSE',
      phonenumber:'9876543210',
      email:'alice@example.com',
      cgpa:8.5
    },{usn:'1NH21EC123',
      name:'Bob',
      branch:'ECE',
      phonenumber:'8765432109',
      email:'bob@example.com',
      cgpa:8.0
    }
  ];
  log(): void {
    this.count++;
    console.log(`Student Service called ${this.count} times`);
  }
  getAll(): studentmodel[] { return [...this.studentlist]; }

  addStudent(student: studentmodel): void {
    this.studentlist.push(student);
  }
  remove(usn:string):void{
    this.studentlist=this.studentlist.filter(s=>s.usn!==usn);
  }
  updateStudent(student:studentmodel):void{
    const index=this.studentlist.findIndex(s=>s.usn===student.usn);
    if(index !== -1){
      this.studentlist[index] = student;
    }
  }
  getByUsn(usn:string):studentmodel | undefined{
    return this.studentlist.find(s=>s.usn===usn);
  }
}
