import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Teacher } from './entities/teacher.entity';
import { Course } from 'src/courses/entities/course.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private teacherRepo: Repository<Teacher>,

    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
  ) {}

  async findOne(id: string) {
    const teacher = await this.teacherRepo.findOne({
      where: { id },
      relations: ['courses'],
    });
    if (!teacher) throw new NotFoundException('Teacher not found');
    return teacher;
  }

  async findOneByEmail(email: string) {
    const teacher = await this.teacherRepo.findOneBy({ email });
    if (teacher) throw new ConflictException('Teacher already exists');
  }

  async create(createTeacherDto: CreateTeacherDto): Promise<Teacher> {
    await this.findOneByEmail(createTeacherDto.email);

    const { courseIds, ...rest } = createTeacherDto;
    const teacher = this.teacherRepo.create(rest);

    if (courseIds && courseIds.length) {
      const courses = await this.courseRepo.findBy({ id: In(courseIds) });
      teacher.courses = courses;
    }

    return await this.teacherRepo.save(teacher);
  }

  async update(
    id: string,
    updateTeacherDto: UpdateTeacherDto,
  ): Promise<Teacher> {
    const teacher = await this.findOne(id);

    const { courseIds, ...rest } = updateTeacherDto;
    Object.assign(teacher, rest);

    if ('courseIds' in updateTeacherDto) {
      if (courseIds && courseIds.length > 0) {
        const courses = await this.courseRepo.findBy({ id: In(courseIds) });
        teacher.courses = courses;
      } else {
        teacher.courses = [];
      }
    }

    return await this.teacherRepo.save(teacher);
  }

  findAll(): Promise<Teacher[]> {
    return this.teacherRepo.find({ relations: ['courses'] });
  }

  async remove(id: string): Promise<Teacher> {
    const teacher = await this.findOne(id);

    return await this.teacherRepo.remove(teacher);
  }
}
