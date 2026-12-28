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

@Controller("contacts")
@UseFilters(FailureFilter)
export class PublishContactsController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  async publishContacts(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const field = new Map([["value", String(userInput)]]);
    const data = field.get("value") ?? "";
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const cardPart = '"' + cell.replace(/"/g, '""') + '"';
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cardPart + ",active\n");
    return { created: true };
  }
}

@Module({ controllers: [PublishContactsController] })
export class PublishContactsModule {}
