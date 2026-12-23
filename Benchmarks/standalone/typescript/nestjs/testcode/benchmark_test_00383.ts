// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CreateParcelsController {
  @RequestMapping({ path: "parcels/create", method: RequestMethod.POST })
  async createParcels(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const sheet = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = sheet.value;
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
