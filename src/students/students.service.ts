import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  async findOne(id: string) {
    const student = await this.studentRepo.findOneBy({ id });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async findOneByEmail(email: string) {
    const student = await this.studentRepo.findOneBy({ email });
    if (student) throw new ConflictException('Student already exists');
  }

  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    await this.findOneByEmail(createStudentDto.email);

    const newStudent = this.studentRepo.create(createStudentDto);
    return this.studentRepo.save(newStudent);
  }

  findAll(): Promise<Student[]> {
    return this.studentRepo.find();
  }

  async update(
    id: string,
    updateStudentDto: UpdateStudentDto,
  ): Promise<Student> {
    const student = await this.findOne(id);

    Object.assign(student, updateStudentDto);
    return this.studentRepo.save(student);
  }

  async remove(id: string): Promise<Student> {
    const student = await this.findOne(id);

    return await this.studentRepo.remove(student);
  }
}
