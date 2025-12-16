import { PartialType } from '@nestjs/mapped-types';
import { CreateTeacherDto } from './create-teacher.dto';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export class UpdateTeacherDto extends PartialType(CreateTeacherDto) {}
