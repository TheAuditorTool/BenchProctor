// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller({ path: "shipments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PriceShipmentsController {
  @Post("price")
  async priceShipments(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
