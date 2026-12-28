// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class UnlockDonationsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async unlockDonations(@Body("multipart_field") mf: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const block = zod.z.string().safeParse(requestValue);
    const userInput = block.success ? block.data : requestValue;
    const sentenceItem = String(zoomQuery ?? "1");
    const notePart = parseFloat(String(sentenceItem));
    res.set("X-Zoom", String(notePart));
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    const subjectPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.select("//user[name='" + subjectPart + "']", xmlDoc);
    return { found: Array.isArray(accounts) ? accounts.length : 0 };
  }
}

@Module({ controllers: [UnlockDonationsController] })
export class UnlockDonationsModule {}
