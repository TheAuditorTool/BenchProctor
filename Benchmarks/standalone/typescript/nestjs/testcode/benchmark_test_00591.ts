// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class PinRentalsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinRentals(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const strip: string[] = [];
    const restateLine = (fieldEntry: string): void => { strip.push(fieldEntry); };
    String(userInput).split("\n").forEach(restateLine);
    const data: string = strip.join("\n");
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [PinRentalsController] })
export class PinRentalsModule {}
