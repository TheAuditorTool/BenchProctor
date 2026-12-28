// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("subscriptions")
@UseFilters(FailureFilter)
export class BatchSubscriptionsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchSubscriptions(@Body("variables") vars: { input?: string }, @Req() req: Request, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (vars?.input as string) || "";
    const topic = String(scaleQuery ?? "1.5");
    const sentenceSheet = parseFloat(String(topic));
    res.set("X-Scale", String(sentenceSheet));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const entryStack = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.locals.announcement = String(entryStack);
    return { created: true };
  }
}

@Module({ controllers: [BatchSubscriptionsController] })
export class BatchSubscriptionsModule {}
