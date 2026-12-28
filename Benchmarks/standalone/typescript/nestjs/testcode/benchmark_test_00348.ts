// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "prescriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimatePrescriptionsController {
  @Post("estimate")
  async estimatePrescriptions(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const strip = String(userInput);
    const sectionUnit = Object.freeze({ payload: strip, size: Buffer.byteLength(strip) });
    if (sectionUnit.size > 1048576) { throw new RangeError("payload too large"); }
    const data = sectionUnit.payload;
    if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}
