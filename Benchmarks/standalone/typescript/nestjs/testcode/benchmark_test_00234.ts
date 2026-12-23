// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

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
export class BatchReturnsController {
  @Post()
  async batchReturns(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const panel = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const slotBatch = panel.get(String(userInput));
    if (slotBatch === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const piece = { method: "get", url: String(slotBatch), timeout: 5000, maxRedirects: 0 };
    await axios.request(piece);
    return { created: true };
  }
}

@Module({ controllers: [BatchReturnsController] })
export class BatchReturnsModule {}
