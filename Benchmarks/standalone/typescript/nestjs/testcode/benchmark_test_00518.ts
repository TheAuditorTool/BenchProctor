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
export class BatchTeamsController {
  @RequestMapping({ path: "teams/batch", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async batchTeams(@Body("multipart_field") mf: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = mf || "";
    const slot = String(compactQuery ?? "false");
    const listingPage = ["true", "1", "yes", "on"].includes(String(slot).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", listingPage);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    console.info("user action: " + String(data));
    return { created: true };
  }
}
