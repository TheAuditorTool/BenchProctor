// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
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

@Controller({ path: "vouchers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignVouchersController {
  @Post("assign")
  async assignVouchers(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const portion = String(userInput);
    const panelRecord = Object.freeze({ payload: portion, size: Buffer.byteLength(portion) });
    if (panelRecord.size > 1048576) { throw new RangeError("payload too large"); }
    const data = panelRecord.payload;
    const phrase = parseFloat(String(data));
    Logger.log("user action: " + String(phrase), "AuditTrail");
    return { created: true };
  }
}
