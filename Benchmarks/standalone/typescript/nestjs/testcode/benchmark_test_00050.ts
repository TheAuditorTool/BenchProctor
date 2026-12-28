// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("portfolios")
@UseFilters(FailureFilter)
export class ShowPortfoliosController {
  @RequestMapping({ path: "show", method: RequestMethod.POST })
  async showPortfolios(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((entry) => entry.trim()).join(",");
    crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
    return { created: true };
  }
}

@Module({ controllers: [ShowPortfoliosController] })
export class ShowPortfoliosModule {}
