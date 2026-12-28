// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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
export class ReserveDiscountsController {
  @Post()
  async reserveDiscounts(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const fragment = zod.z.string().safeParse(requestValue);
    const userInput = fragment.success ? fragment.data : requestValue;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
    if (!row) { throw new NotFoundException({error:"not found"}); }
    const value = (row as any).name;
    return { name: value };
  }
}

@Module({ controllers: [ReserveDiscountsController] })
export class ReserveDiscountsModule {}
