import { StreamService } from './stream.service';
export declare class StreamController {
    private readonly streamService;
    constructor(streamService: StreamService);
    stream(): import("rxjs").Observable<{
        data: any;
    }>;
}
