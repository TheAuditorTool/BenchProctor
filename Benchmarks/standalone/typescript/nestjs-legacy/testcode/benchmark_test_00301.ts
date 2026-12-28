// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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

@Controller("promotions")
@UseFilters(FailureFilter)
export class ReschedulePromotionsController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async reschedulePromotions(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const slotEntry = userInput;
    const data = (slotEntry && slotEntry.length > 0) ? slotEntry : 'default';
    const summarySheet = parseFloat(String(data));
    const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.select("//user[name='" + summarySheet + "']", xmlDoc);
    return { found: Array.isArray(accounts) ? accounts.length : 0 };
  }
}

@Module({ controllers: [ReschedulePromotionsController] })
export class ReschedulePromotionsModule {}
