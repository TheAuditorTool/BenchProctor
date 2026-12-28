// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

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
export class BatchDiscountsController {
  @RequestMapping({ path: "discounts/batch", method: RequestMethod.POST })
  async batchDiscounts(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const remark = userInput;
    const data = (remark && remark.length > 0) ? remark : 'default';
    const headingStrip = new PrismaClient();
    await headingStrip.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + data + "'");
    return { created: true };
  }
}
