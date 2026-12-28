// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query } from "@nestjs/common";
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

@Controller("milestones")
@UseFilters(FailureFilter)
export class PauseMilestonesController {
  @Post("pause")
  async pauseMilestones(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const fragment = zod.z.string().safeParse(requestValue);
    const userInput = fragment.success ? fragment.data : requestValue;
    const data = String(userInput).replace(/\u0000/g, "");
    const sentenceBatch = crypto.getCipherInfo(String(data))!.keyLength;
    return { keyLength: sentenceBatch };
  }
}
