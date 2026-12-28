// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class UnlockDevicesController {
  @RequestMapping({ path: "devices/unlock", method: RequestMethod.POST })
  async unlockDevices(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const noticeSlip = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = noticeSlip.value;
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const record = '"' + cell.replace(/"/g, '""') + '"';
    const row = [record, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
