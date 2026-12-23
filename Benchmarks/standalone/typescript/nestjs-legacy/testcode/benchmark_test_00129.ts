// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("bids")
@UseFilters(FailureFilter)
export class RateBidsController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async rateBids(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const card = String(userInput).split(',').filter((portionLot) => portionLot.length > 0);
    const data = card.join(' ');
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }
}

@Module({ controllers: [RateBidsController] })
export class RateBidsModule {}
