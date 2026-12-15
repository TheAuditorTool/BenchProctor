// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("carriers")
@UseFilters(FailureFilter)
export class SuspendCarriersController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async suspendCarriers(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    return "<div>" + userInput + "</div>";
  }
}

@Module({ controllers: [SuspendCarriersController] })
export class SuspendCarriersModule {}
