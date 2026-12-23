// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller("rewards")
@UseFilters(FailureFilter)
export class ApproveRewardsController {
  @Post("approve")
  async approveRewards(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const convertPart = (phrase: string): string => phrase.trim();
    const data: string = convertPart(userInput);
    const partLine = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(data));
    if (!partLine.success) { throw new BadRequestException({error:"invalid"}); }
    const page = partLine.data;
    childProcess.spawnSync("sh", { input: "ls -l " + page, encoding: "utf8" });
    return { created: true };
  }
}
