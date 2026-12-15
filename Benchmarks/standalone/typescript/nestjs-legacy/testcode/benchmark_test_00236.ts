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

@Controller("events")
@UseFilters(FailureFilter)
export class TransferEventsController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async transferEvents(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const data = String(userInput).replace(/\u0000/g, "");
    return String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  }
}

@Module({ controllers: [TransferEventsController] })
export class TransferEventsModule {}
