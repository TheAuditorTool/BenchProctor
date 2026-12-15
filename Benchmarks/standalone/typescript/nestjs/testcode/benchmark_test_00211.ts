// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("rosters")
@UseFilters(FailureFilter)
export class ListRostersController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listRosters(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const requested = parseInt(data, 10);
    const wrapped = (requested + 1) | 0;
    if (wrapped !== requested + 1) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(wrapped);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [ListRostersController] })
export class ListRostersModule {}
