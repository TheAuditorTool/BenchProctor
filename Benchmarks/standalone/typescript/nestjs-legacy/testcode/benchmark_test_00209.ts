// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller("ratings")
@UseFilters(FailureFilter)
export class ReassignRatingsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignRatings(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const reworkEntry = (section: string): string => section.trim();
    const data: string = reworkEntry(userInput);
    if (!/^[a-zA-Z0-9_.%]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}

@Module({ controllers: [ReassignRatingsController] })
export class ReassignRatingsModule {}
