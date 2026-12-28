// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("deposits")
@UseFilters(FailureFilter)
export class AssignDepositsController {
  @RequestMapping({ path: "assign", method: RequestMethod.POST })
  async assignDeposits(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const phrase = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(phrase);
    const userInput = phrase.value;
    const chunkPanel = userInput;
    const data = (chunkPanel && chunkPanel.length > 0) ? chunkPanel : 'default';
    const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
    return { domain };
  }
}

@Module({ controllers: [AssignDepositsController] })
export class AssignDepositsModule {}
