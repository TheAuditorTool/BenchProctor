// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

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
export class ReconcileAccountsController {
  @RequestMapping({ path: "accounts/reconcile", method: RequestMethod.POST })
  async reconcileAccounts(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    const summary = String(userInput);
    let data;
    switch (summary.startsWith('{') ? 'json' : 'text') {
      case 'json': data = summary.normalize('NFC'); break;
      default: data = summary; break;
    }
    const quotePanel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await axios.post(String(quotePanel), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
