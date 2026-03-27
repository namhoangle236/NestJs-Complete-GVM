import { Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { TemporalSource } from './domain/temporal-source';

@Injectable()
export class StreamService {

  private source = new TemporalSource();

  getCounterStream(): Observable<any> {
    return this.source.getStream();
  }
}