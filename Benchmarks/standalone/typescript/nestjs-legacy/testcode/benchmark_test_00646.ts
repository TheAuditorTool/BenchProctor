// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class MergeRostersController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  async mergeRosters(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const notice = crypto.getCipherInfo(String(data));
    if (!notice) { throw new NotFoundException({ error: "unknown cipher" }); }
    const keyLength = notice.keyLength;
    return { keyLength };
  }
}

@Module({ controllers: [MergeRostersController] })
export class MergeRostersModule {}
