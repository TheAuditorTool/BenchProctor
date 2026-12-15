// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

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
export class ReopenFleetsController {
  @RequestMapping({ path: "fleets/reopen", method: RequestMethod.POST })
  async reopenFleets(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    Logger.log("user action: " + String(processed), "AuditTrail");
    return { created: true };
  }
}
