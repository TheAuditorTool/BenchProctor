// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("partners")
@UseFilters(FailureFilter)
export class RatePartnersController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async ratePartners(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    crypto.createHash("sha256").update(data).digest("hex");
    return { created: true };
  }
}

@Module({ controllers: [RatePartnersController] })
export class RatePartnersModule {}
