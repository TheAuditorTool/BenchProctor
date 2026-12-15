// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("refunds")
@UseFilters(FailureFilter)
export class NotifyRefundsController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async notifyRefunds(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + processed + "</div>";
  }
}

@Module({ controllers: [NotifyRefundsController] })
export class NotifyRefundsModule {}
