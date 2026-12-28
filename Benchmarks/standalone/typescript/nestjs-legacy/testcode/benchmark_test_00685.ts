// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class LockMilestonesController {
  @Post()
  async lockMilestones(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const piece = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(piece);
    const userInput = piece.value;
    const data = nodeUtil.format("%s", userInput);
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }
}

@Module({ controllers: [LockMilestonesController] })
export class LockMilestonesModule {}
