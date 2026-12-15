// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class PriceFacilitiesController {
  @RequestMapping({ path: "price/:id", method: RequestMethod.POST })
  async priceFacilities(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const fingerprint = crypto.hash("sha256", String(data));
    return { fingerprint };
  }
}

@Module({ controllers: [PriceFacilitiesController] })
export class PriceFacilitiesModule {}
