// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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
export class PinBookingsController {
  @Post()
  async pinBookings(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    const element = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(String(data));
    if (!element.success) { throw new BadRequestException({error:"invalid"}); }
    const partPiece = element.data;
    req.app.set("announcement", String(partPiece));
    return { created: true };
  }
}

@Module({ controllers: [PinBookingsController] })
export class PinBookingsModule {}
