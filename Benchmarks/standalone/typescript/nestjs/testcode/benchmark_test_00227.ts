// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("bookings")
@UseFilters(FailureFilter)
export class ReopenBookingsController {
  @Post("reopen")
  async reopenBookings(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + processed + "']");
    return { found: userMatches.length > 0 };
  }
}
