// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import lodash from "lodash";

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
export class LockRegistrationsController {
  @Post()
  async lockRegistrations(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const segment = String(userInput);
    const recordLeaf = Object.freeze({ payload: segment, size: Buffer.byteLength(segment) });
    if (recordLeaf.size > 1048576) { throw new RangeError("payload too large"); }
    const data = recordLeaf.payload;
    const posting = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = lodash.shuffle([...posting]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [LockRegistrationsController] })
export class LockRegistrationsModule {}
