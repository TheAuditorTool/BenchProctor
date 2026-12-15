// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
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

@Controller("addresses")
@UseFilters(FailureFilter)
export class ReviewAddressesController {
  @RequestMapping({ path: "review", method: RequestMethod.POST })
  async reviewAddresses(@Headers("x-forwarded-for") xff: string, @Req() req: Request): Promise<unknown> {
    const userInput = xff || "";
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    req.app.locals.announcement = String(processed);
    return { created: true };
  }
}

@Module({ controllers: [ReviewAddressesController] })
export class ReviewAddressesModule {}
