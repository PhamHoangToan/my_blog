import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './posts.schema';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  async create(post: Partial<Post>): Promise<Post> {
    const createdPost = new this.postModel(post);
    return createdPost.save();
  }

  async findAll(): Promise<Post[]> {
    return this.postModel.find().exec();
  }

  async incrementLikes(id: string): Promise<Post | null> {
    return this.postModel.findByIdAndUpdate(
      id,
      { $inc: { likes: 1 } },
      { new: true },
    );
  }

  // posts.service.ts
  async findOne(id: string): Promise<Post> {
    const post = await this.postModel
      .findByIdAndUpdate(
        id,
        { $inc: { views: 1 } }, // chỉ tăng view ở đây
        { new: true },
      )
      .exec();
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async findPopular(): Promise<Post[]> {
    return this.postModel.find().sort({ views: -1 }).limit(3).exec();
  }

  async findLatest(limit = 10): Promise<Post[]> {
    return this.postModel.find().sort({ createdAt: -1 }).limit(limit).exec();
  }
  async update(id: string, post: Partial<Post>): Promise<Post> {
    const updatedPost = await this.postModel
      .findByIdAndUpdate(id, post, { new: true })
      .exec();
    if (!updatedPost) throw new NotFoundException('Post not found');
    return updatedPost;
  }

  async remove(id: string): Promise<void> {
    const result = await this.postModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException('Post not found');
  }

  async getCategories(): Promise<string[]> {
    const categories = await this.postModel.aggregate([
      {
        $group: {
          _id: { $toLower: '$category' }, // gom theo lowercase
        },
      },
      { $replaceRoot: { newRoot: { category: '$_id' } } },
    ]);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
    return categories.map((c) => c.category);
  }
}
