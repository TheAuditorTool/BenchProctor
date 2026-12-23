// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "prescriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RatePrescriptionsController {
  @Post("rate")
  async ratePrescriptions(@Headers("accept") accept: string, @Req() req: Request, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const portion = String(compactQuery ?? "false");
    const entryPart = ["true", "1", "yes", "on"].includes(String(portion).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", entryPart);
    const [data] = String(userInput).split(',');
    const heading = parseFloat(String(data));
    req.session.data = String(heading);
    return { created: true };
  }
}
