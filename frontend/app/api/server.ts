import { createServer, proxy } from 'aws-serverless-express';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../backend/src/app.module';
import * as express from 'express';

const expressApp = express();
const nestApp = await NestFactory.create(AppModule, expressApp);
await nestApp.init();

const server = createServer(expressApp);
export default (req, res) => proxy(server, req, res);
