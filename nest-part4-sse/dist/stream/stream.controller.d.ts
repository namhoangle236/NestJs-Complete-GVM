export declare class StreamController {
    stream(): import("rxjs").Observable<{
        data: {
            sequence: number;
            message: string;
            timestamp: string;
            status: string;
        };
    }>;
}
