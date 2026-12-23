// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleRegistrationsController {
  @RequestMapping({ path: "registrations/reschedule", method: RequestMethod.POST })
  async rescheduleRegistrations(@Headers("origin") origin: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const tile = String(feedQuery ?? "status");
    const columnLeaf = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const title = columnLeaf.get(String(tile));
    if (title === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Feed", title);
    const cell = new Map([["value", String(userInput)]]);
    const data = cell.get("value") ?? "";
    const piece = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
    await axios.request(piece);
    return { created: true };
  }
}
