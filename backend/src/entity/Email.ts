import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("emails")
export class Email {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column({ default: "Assunto padrão" })
  subject!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
