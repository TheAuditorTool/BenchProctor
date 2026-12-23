// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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

@Controller("deposits")
@UseFilters(FailureFilter)
export class PlanDepositsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planDeposits(@Headers("authorization") basicAuth: string, @Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const cell: string = String(userInput);
    const outlineCard: string[] = [];
    let summary = 0;
    while (summary < cell.length) { outlineCard.push(cell.slice(summary, summary + 4096)); summary += 4096; }
    const data: string = outlineCard.join('');
    req.app.set("announcement", String(data));
    return { created: true };
  }
}

@Module({ controllers: [PlanDepositsController] })
export class PlanDepositsModule {}
