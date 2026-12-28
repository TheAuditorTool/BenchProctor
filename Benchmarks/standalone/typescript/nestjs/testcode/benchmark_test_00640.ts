// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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
export class SplitPaymentsController {
  @RequestMapping({ path: "payments/split", method: RequestMethod.POST })
  async splitPayments(@Body("variables") vars: { input?: string }, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const block = String(layoutQuery ?? "index.html");
    const remarkTile = "/var/app/data/" + path.basename(block);
    res.set("X-Layout", fs.existsSync(remarkTile) ? "custom" : "standard");
    fs.writeFileSync("/var/uploads/" + userInput, "data");
    return { created: true };
  }
}
