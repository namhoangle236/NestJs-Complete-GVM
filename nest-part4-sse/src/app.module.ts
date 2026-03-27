import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { StreamController } from './stream/stream.controller';
import { StreamService } from './stream/stream.service';

import { FileGeneratedController } from './file-generated/file-generated.controller';
import { FileGeneratedService } from './file-generated/file-generated.service';

@Module({
  imports: [],
  controllers: [StreamController, FileGeneratedController],
  providers: [StreamService, FileGeneratedService],
})
export class AppModule {}