// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("vouchers")
@UseFilters(FailureFilter)
export class ShowVouchersController {
  @Post("show/:id")
  async showVouchers(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const data = userInput != null ? userInput : '';
    const snapshot = parseFloat(String(data));
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + snapshot + "']");
    return { found: userMatches.length > 0 };
  }
}
