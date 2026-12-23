// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import { Script } from "node:vm";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "reservations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class HoldReservationsController {
  @Post("hold")
  async holdReservations(@Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const part = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(part))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", part);
    const extentLine: string[] = [];
    extentLine.push(String(userInput));
    const data = extentLine.join("");
    new Script(String(data)).runInNewContext({ Math });
    return { created: true };
  }
}
