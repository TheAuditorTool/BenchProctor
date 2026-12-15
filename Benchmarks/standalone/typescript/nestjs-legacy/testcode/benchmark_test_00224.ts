// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "devices", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockDevicesController {
  @Post("unlock")
  async unlockDevices(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = `${userInput}`;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    Logger.log("user action: " + String(processed), "AuditTrail");
    return { created: true };
  }
}
