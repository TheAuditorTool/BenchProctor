// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req } from "@nestjs/common";
import { Request, Response } from "express";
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
export class ResumeCouponsController {
  @Post()
  async resumeCoupons(@Query("id") id: string, @Req() req: Request): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    Object.assign(req.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [ResumeCouponsController] })
export class ResumeCouponsModule {}
