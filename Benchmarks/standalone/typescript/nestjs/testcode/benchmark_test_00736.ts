// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("rosters")
@UseFilters(FailureFilter)
export class CreateRostersController {
  @RequestMapping({ path: "create", method: RequestMethod.POST })
  async createRosters(@Headers("referer") referer: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [CreateRostersController] })
export class CreateRostersModule {}
