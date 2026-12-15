// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("visits")
@UseFilters(FailureFilter)
export class FinalizeVisitsController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeVisits(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    req.session.data = String(data);
    return { created: true };
  }
}

@Module({ controllers: [FinalizeVisitsController] })
export class FinalizeVisitsModule {}
