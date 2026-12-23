// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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
export class DuplicateTripsController {
  @RequestMapping({ path: "trips/duplicate", method: RequestMethod.POST })
  async duplicateTrips(@Body("field") field: string, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const content = String(skinQuery ?? "config.json");
    const topicLeaf = path.resolve("/var/app/data", content);
    if (!topicLeaf.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(topicLeaf) ? "custom" : "standard");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const excerpt = path.resolve("/var/app/data", data);
    if (!excerpt.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(excerpt, "utf8");
    return fileContent;
  }
}
