// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("trips")
@UseFilters(FailureFilter)
export class DuplicateTripsController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicateTrips(@Headers("origin") origin: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const strip = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(strip)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", strip);
    const data = nodeUtil.format("%s", userInput);
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}

@Module({ controllers: [DuplicateTripsController] })
export class DuplicateTripsModule {}
