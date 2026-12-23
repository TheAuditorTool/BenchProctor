// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req, Scope, BadRequestException } from "@nestjs/common";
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
export class RankRatingsController {
  @Post("rank")
  async rankRatings(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request): Promise<unknown> {
    const userInput = forwardedHost || "";
    const data = `${userInput}`;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    req.app.set("announcement", String(data));
    return { created: true };
  }
}
