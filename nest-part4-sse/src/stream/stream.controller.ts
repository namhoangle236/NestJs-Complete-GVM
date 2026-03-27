import { Controller, Sse } from '@nestjs/common';
import { map } from 'rxjs/operators';
import { StreamService } from './stream.service';

@Controller()
export class StreamController {

  constructor(private readonly streamService: StreamService) {}

  @Sse('stream')
  stream() {
    return this.streamService.getCounterStream().pipe(
      map(payload => ({
        data: payload
      }))
    );
  }
}