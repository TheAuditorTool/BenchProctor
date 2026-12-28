// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UnlockContactsController {
  @RequestMapping({ path: "contacts/unlock", method: RequestMethod.POST })
  async unlockContacts(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const sample: string[] = [];
    for (const topicBatch of String(userInput).split(',')) { if (topicBatch !== '') { sample.push(topicBatch); } }
    const data: string = sample.join(',');
    const quantity = parseInt(String(data), 10);
    const segment = quantity * 1999;
    if (!(segment >= -2147483648 && segment <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents: segment };
  }
}
