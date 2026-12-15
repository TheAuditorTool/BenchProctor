// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import lodash from "lodash";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("coupons")
@UseFilters(FailureFilter)
export class ReserveCouponsController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reserveCoupons(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(userInput).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [ReserveCouponsController] })
export class ReserveCouponsModule {}
