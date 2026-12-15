// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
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

@Controller("vehicles")
@UseFilters(FailureFilter)
export class ReserveVehiclesController {
  @Post("reserve")
  async reserveVehicles(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
