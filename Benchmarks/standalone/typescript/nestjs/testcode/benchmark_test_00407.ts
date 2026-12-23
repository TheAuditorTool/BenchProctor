// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("seasons")
@UseFilters(FailureFilter)
export class PlanSeasonsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planSeasons(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.set("announcement", String(data));
    return { created: true };
  }
}

@Module({ controllers: [PlanSeasonsController] })
export class PlanSeasonsModule {}
