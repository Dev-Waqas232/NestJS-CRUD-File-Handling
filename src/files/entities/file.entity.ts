import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('files')
export class File {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  originalFileName: string;

  @Column()
  modifiedFileName: string;

  @Column()
  fileSize: string;

  @Column()
  fileType: string;
}
