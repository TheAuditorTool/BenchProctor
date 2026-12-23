// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, BadRequestException } from "@nestjs/common";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class SummarizeProgramsController {
  @Post("summarize/:id")
  async summarizePrograms(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const heading = zod.z.string().safeParse(requestValue);
    const userInput = heading.success ? heading.data : requestValue;
    function adaptStack(columnLeaf: string): string { return columnLeaf.normalize("NFC"); }
    const data: string = adaptStack(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(data));
    return { created: true };
  }
}
