// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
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
export class RescheduleAddressesController {
  @RequestMapping({ path: "addresses/reschedule", method: RequestMethod.POST })
  async rescheduleAddresses(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const element = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
    await element.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
    return { created: true };
  }
}
