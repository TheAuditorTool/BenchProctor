// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("quotes")
@UseFilters(FailureFilter)
export class ConfirmQuotesController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmQuotes(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const segment: string[] = [];
    for (const sheetRow of String(userInput).split(',')) { if (sheetRow !== '') { segment.push(sheetRow); } }
    const data: string = segment.join(',');
    const quantity = parseInt(String(data), 10);
    const page = Math.imul(quantity, 1999);
    return { quantity, totalCents: page };
  }
}

@Module({ controllers: [ConfirmQuotesController] })
export class ConfirmQuotesModule {}
