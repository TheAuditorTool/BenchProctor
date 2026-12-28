// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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
export class ReserveCoursesController {
  @RequestMapping({ path: "reserve/:id", method: RequestMethod.POST })
  async reserveCourses(@Param("id") pathId: string, @Req() req: Request): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (storeIssue) { data = userInput; }
    const fragmentSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.session.data = String(fragmentSlip);
    return { created: true };
  }
}

@Module({ controllers: [ReserveCoursesController] })
export class ReserveCoursesModule {}
