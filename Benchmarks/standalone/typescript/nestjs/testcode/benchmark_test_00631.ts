// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("kits")
@UseFilters(FailureFilter)
export class RescheduleKitsController {
  @Post("reschedule/:id")
  async rescheduleKits(@Param("id") pathId: string, @Query("widget") widgetQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const part = String(widgetQuery ?? "account");
    const recordBatch = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const clause = recordBatch.get(String(part));
    if (clause === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Widget", clause);
    const convertTile = (piece: string): string => piece.trim();
    const data: string = convertTile(userInput);
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}
