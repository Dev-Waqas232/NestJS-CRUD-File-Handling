import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Repository } from 'typeorm';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course) private courseRepo: Repository<Course>,
  ) {}

  async findOne(id: string) {
    const course = await this.courseRepo.findOneBy({ id });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async findOneByName(name: string) {
    return await this.courseRepo.findOne({ where: { name } });
  }

  async findAll() {
    return this.courseRepo.find();
  }

  async create(body: CreateCourseDto): Promise<Course> {
    const course = await this.findOneByName(body.name);
    if (course) throw new ConflictException('Course already exists');

    const newCourse = this.courseRepo.create({ name: body.name });

    return this.courseRepo.save(newCourse);
  }

  async update(id: string, body: UpdateCourseDto): Promise<Course> {
    const course = await this.findOne(id);

    if (body.name) course.name = body.name;

    return this.courseRepo.save(course);
  }

  async delete(id: string): Promise<Course> {
    const course = await this.findOne(id);

    return this.courseRepo.remove(course);
  }
}
