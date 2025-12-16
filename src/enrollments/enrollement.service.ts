import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Enrollment } from './entities/enrollment.entity';
import { Student } from 'src/students/entities/student.entity';
import { Course } from 'src/courses/entities/course.entity';

import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentRepo: Repository<Enrollment>,

    @InjectRepository(Student)
    private studentRepo: Repository<Student>,

    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
  ) {}

  async findStudentById(id: string) {
    const student = await this.studentRepo.findOneBy({ id });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async findCourseById(id: string) {
    const course = await this.courseRepo.findOneBy({ id });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async create(dto: CreateEnrollmentDto) {
    const student = await this.findStudentById(dto.studentId);

    const course = await this.findCourseById(dto.courseId);

    const newEnrollment = this.enrollmentRepo.create({ student, course });
    return this.enrollmentRepo.save(newEnrollment);
  }

  async findAll() {
    return this.enrollmentRepo.find({
      relations: ['student', 'course'],
    });
  }

  async findOne(id: string) {
    const enrollment = await this.enrollmentRepo.findOne({
      where: { id },
      relations: ['student', 'course'],
    });

    if (!enrollment) throw new NotFoundException('Enrollment not found');

    return enrollment;
  }

  async update(id: string, dto: UpdateEnrollmentDto) {
    const enrollment = await this.findOne(id);

    if (dto.studentId) {
      const student = await this.findStudentById(dto.studentId);
      enrollment.student = student;
    }

    if (dto.courseId) {
      const course = await this.findCourseById(dto.courseId);
      enrollment.course = course;
    }

    return this.enrollmentRepo.save(enrollment);
  }

  async remove(id: string) {
    const enrollment = await this.findOne(id);
    return this.enrollmentRepo.remove(enrollment);
  }
}
