import { Controller, Get } from '@nestjs/common';
import { FileGeneratedService } from './file-generated.service';
import { Query } from '@nestjs/common';

@Controller('file-generated')
export class FileGeneratedController {

  constructor(
    private readonly fileGeneratedService: FileGeneratedService
  ) {}

  @Get()
  getFileGenerated(@Query('view') view: string) {
    return this.fileGeneratedService.getShapedProducts(view);
  }

}