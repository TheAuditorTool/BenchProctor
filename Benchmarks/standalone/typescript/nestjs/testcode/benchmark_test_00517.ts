// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenCampaignsController {
  @RequestMapping({ path: "campaigns/reopen", method: RequestMethod.POST })
  async reopenCampaigns(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const posting = String(userInput);
    let data;
    switch (posting.startsWith('{') ? 'json' : 'text') {
      case 'json': data = posting.normalize('NFC'); break;
      default: data = posting; break;
    }
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
    return { total };
  }
}
