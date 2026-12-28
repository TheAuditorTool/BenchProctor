// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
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

@Controller("forecasts")
@UseFilters(FailureFilter)
export class RestoreForecastsController {
  @Post("restore")
  async restoreForecasts(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const block: string[] = [];
    const collectPart = (clausePart: string): void => { block.push(clausePart); };
    String(userInput).split("\n").forEach(collectPart);
    const data: string = block.join("\n");
    const recordRow = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + recordRow + "']");
    return { found: userMatches.length > 0 };
  }
}
