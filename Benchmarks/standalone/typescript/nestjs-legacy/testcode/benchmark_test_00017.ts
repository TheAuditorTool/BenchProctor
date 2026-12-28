// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller()
@UseFilters(FailureFilter)
export class ReviewCoursesController {
  @Post()
  async reviewCourses(@Headers("origin") origin: string, @Res() res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const summary = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = summary;
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [ReviewCoursesController] })
export class ReviewCoursesModule {}
