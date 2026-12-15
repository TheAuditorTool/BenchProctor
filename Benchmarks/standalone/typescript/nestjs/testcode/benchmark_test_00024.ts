// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller("promotions")
@UseFilters(FailureFilter)
export class ReconcilePromotionsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  async reconcilePromotions(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const data = `${userInput}`;
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [ReconcilePromotionsController] })
export class ReconcilePromotionsModule {}
