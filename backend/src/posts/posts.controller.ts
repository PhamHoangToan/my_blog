import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  Patch,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { PostsService } from './posts.service';
import { PostDocument, Post as PostModel } from './posts.schema';
import type { Express } from 'express';

import { ParseObjectIdPipe } from '../pipes/parse-object-id.pipe'; // Custom pipe for ObjectId validation

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  // === 1. Upload ảnh + tạo bài viết ===
  @Post('create-with-image')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  async createWithImage(
    @UploadedFile() file: Express.Multer.File,
    @Body() post: Partial<PostDocument>,
  ) {
    if (!file) throw new BadRequestException('Image file is required');
    if (!post.title || !post.content)
      throw new BadRequestException('Title and content are required');

    // gán đường dẫn ảnh
    post.image = `/uploads/${file.filename}`;

    // fallback cho các field không gửi lên
    if (!post.author) post.author = 'Anonymous';
    if (!post.category) post.category = 'General';
    if (!post.status) post.status = 'draft';

    return this.postsService.create(post);
  }

  // === 2. Lấy tất cả bài viết ===
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get('categories')
  getCategories() {
    return this.postsService.getCategories();
  }
  @Get('popular')
  findPopular() {
    console.log(' API /posts/popular được gọi');
    return this.postsService.findPopular();
  }

  // posts.controller.ts
  @Patch(':id/like')
  async likePost(@Param('id') id: string) {
    return this.postsService.incrementLikes(id);
  }

  @Get('news')
  async getLatestPosts() {
    return this.postsService.findLatest(10);
  }

  // === 3. Lấy bài viết theo id ===
  @Get(':id')
  async findOne(@Param('id') id: string) {
    console.log(' API /posts/:id được gọi với id =', id);
    return this.postsService.findOne(id);
  }

  // === 4. Cập nhật bài viết ===
  @Put(':id')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() post: Partial<PostModel>,
  ) {
    if (file) {
      post.image = `/uploads/${file.filename}`;
    }
    return this.postsService.update(id, post);
  }

  // === 5. Xóa bài viết ===
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.postsService.remove(id);
  }
}
