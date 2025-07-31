import { Component, OnInit } from '@angular/core';
import { Course } from '../../models/course';
import { CourseService } from '../../services/course.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-learning',
  imports: [CommonModule],
  templateUrl: './learning.component.html',
  styleUrl: './learning.component.css'
})
export class LearningComponent implements OnInit {
  course!:Course;

  constructor(private service: CourseService) {}

  ngOnInit(): void {
    this.course = this.service.getCourse();
  }
}
