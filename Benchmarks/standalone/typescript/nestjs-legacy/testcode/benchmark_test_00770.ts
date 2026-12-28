// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UnlockLocationsController {
  @Post()
  async unlockLocations(@Body("variables") vars: { input?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    return res.redirect(303, String(data));
  }
}

@Module({ controllers: [UnlockLocationsController] })
export class UnlockLocationsModule {}
