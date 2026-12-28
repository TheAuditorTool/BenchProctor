// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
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

@Controller("payouts")
@UseFilters(FailureFilter)
export class PlanPayoutsController {
  @Post("plan")
  async planPayouts(@Query("id") id: string, @Req() req: Request, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const strip = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
    const userInput = strip.value;
    const titleRecord = String(ratioQuery ?? "0.5");
    const detail = parseFloat(String(titleRecord));
    res.set("X-Ratio", String(detail));
    const slotBlock = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = slotBlock.value;
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
