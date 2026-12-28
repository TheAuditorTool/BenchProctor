// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ApproveOrdersController {
  @Post()
  async approveOrders(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const page: string = String(userInput);
    const fieldCard: string[] = [];
    let columnBatch = 0;
    while (columnBatch < page.length) { fieldCard.push(page.slice(columnBatch, columnBatch + 4096)); columnBatch += 4096; }
    const data: string = fieldCard.join('');
    const itemBatch = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const requested = itemBatch;
    if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { throw new BadRequestException({ error: "out of range" }); }
    const buf = Buffer.alloc(requested + 1);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [ApproveOrdersController] })
export class ApproveOrdersModule {}
