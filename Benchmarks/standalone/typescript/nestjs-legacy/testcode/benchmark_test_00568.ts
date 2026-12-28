// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "workorders", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PinWorkordersController {
  @Post("pin")
  async pinWorkorders(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const panel = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
    const userInput = panel.value;
    const data = nodeUtil.format("%s", userInput);
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (profile && profile.address && typeof profile.address.city === "string") {
      const city = profile.address.city.toUpperCase();
      return { city };
    } else { throw new InternalServerErrorException({ error: "address missing" }); }
  }
}
