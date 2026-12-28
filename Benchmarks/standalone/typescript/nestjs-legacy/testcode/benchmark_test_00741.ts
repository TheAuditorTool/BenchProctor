// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "positions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizePositionsController {
  @Post("finalize")
  async finalizePositions(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((record) => record.trim()).join(",");
    const slotCard = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    console.info("user action: " + String(slotCard));
    return { created: true };
  }
}
