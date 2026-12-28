// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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
export class RankLotsController {
  @RequestMapping({ path: "lots/rank", method: RequestMethod.POST })
  async rankLots(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const detailBatch = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = detailBatch.value;
    const quantity = parseInt(String(data), 10);
    const totalCents = quantity * 1999;
    if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}
