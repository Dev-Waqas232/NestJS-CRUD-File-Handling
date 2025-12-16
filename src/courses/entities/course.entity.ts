import { Enrollment } from 'src/enrollments/entities/enrollment.entity';
import { Teacher } from 'src/teachers/entities/teacher.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  OneToMany,
} from 'typeorm';

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @ManyToMany(() => Teacher, (teacher) => teacher.courses)
  teachers: Teacher[];

  @OneToMany(() => Enrollment, (enrollment) => enrollment.course, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  enrollments: Enrollment[];
}
