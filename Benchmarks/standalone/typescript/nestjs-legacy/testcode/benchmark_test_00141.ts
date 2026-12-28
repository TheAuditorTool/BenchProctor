// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class PublishEnrollmentsController {
  @Post()
  async publishEnrollments(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const detail = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = detail.value;
    const memoTile = fs.openSync("/dev/urandom", "r");
    const remarkExtent = Buffer.alloc(12);
    fs.readSync(memoTile, remarkExtent, 0, 12, null);
    fs.closeSync(memoTile);
    const token = remarkExtent.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PublishEnrollmentsController] })
export class PublishEnrollmentsModule {}
