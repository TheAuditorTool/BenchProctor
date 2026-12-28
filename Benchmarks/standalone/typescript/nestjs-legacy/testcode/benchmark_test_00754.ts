// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "shifts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TransferShiftsController {
  @Post("transfer")
  async transferShifts(@Body("variables") vars: { input?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}
