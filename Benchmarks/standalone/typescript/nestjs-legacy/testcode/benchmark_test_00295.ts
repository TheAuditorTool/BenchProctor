// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "ratings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PauseRatingsController {
  @Post("pause")
  async pauseRatings(@Req() req: Request, @Query("locale") localeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const content = String(localeQuery ?? "en");
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(content)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Locale", content);
    const data = String(userInput).replace(/\u0000/g, "");
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
