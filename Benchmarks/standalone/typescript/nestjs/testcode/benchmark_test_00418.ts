// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class PauseBatchesController {
  @RequestMapping({ path: "batches/pause", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async pauseBatches(@Body("multipart_field") mf: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = mf || "";
    const heading = String(compactQuery ?? "false");
    const pieceLot = ["true", "1", "yes", "on"].includes(String(heading).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", pieceLot);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const phrase = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("user action: " + String(phrase));
    return { created: true };
  }
}
