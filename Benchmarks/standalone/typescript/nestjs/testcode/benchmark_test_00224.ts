// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("courses")
@UseFilters(FailureFilter)
export class SummarizeCoursesController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeCourses(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const recordCount = parseInt(String(data), 10);
    if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(recordCount * 64);
    return { allocated: table.byteLength };
  }
}

@Module({ controllers: [SummarizeCoursesController] })
export class SummarizeCoursesModule {}
