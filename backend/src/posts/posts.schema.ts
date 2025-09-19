import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PostDocument = Post & Document;

@Schema({ timestamps: true }) // sẽ tự có createdAt, updatedAt
export class Post {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ default: 'Anonymous' })
  author: string;

  @Prop([String])
  tags: string[];

  @Prop()
  image?: string;

  @Prop({ default: 'General' })
  category?: string;

  @Prop({ default: false })
  published: boolean;

  @Prop({ default: 0 })
  views: number;

  @Prop({ default: 0 })
  likes: number;

  @Prop({ default: 0 })
  commentsCount: number;

  @Prop()
  summary?: string; // tóm tắt ngắn gọn

  @Prop({ default: 'draft' })
  status: 'draft' | 'pending' | 'published' | 'archived';
}

export const PostSchema = SchemaFactory.createForClass(Post);
