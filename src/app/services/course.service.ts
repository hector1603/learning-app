import { Injectable } from '@angular/core';
import { Course } from '../models/course';
import { courseData } from '../data/course.data';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private course:Course = courseData;

  getCourse():Course {
    return this.course;
  }
}
