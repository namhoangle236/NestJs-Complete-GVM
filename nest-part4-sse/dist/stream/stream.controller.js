"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StreamController = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let StreamController = class StreamController {
    stream() {
        return (0, rxjs_1.interval)(2000).pipe((0, rxjs_1.map)(count => ({
            data: {
                sequence: count + 1,
                message: `You are event ${count + 1}`,
                timestamp: new Date().toISOString(),
                status: 'processing'
            }
        })));
    }
};
exports.StreamController = StreamController;
__decorate([
    (0, common_1.Sse)('stream'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], StreamController.prototype, "stream", null);
exports.StreamController = StreamController = __decorate([
    (0, common_1.Controller)()
], StreamController);
//# sourceMappingURL=stream.controller.js.map