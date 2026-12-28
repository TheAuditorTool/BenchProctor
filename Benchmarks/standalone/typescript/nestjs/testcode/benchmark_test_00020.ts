// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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
export class SettlePaymentsController {
  @Post()
  @Header("Content-Type", "text/html")
  async settlePayments(@Headers("x-custom-header") hdr: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = hdr || "";
    const phrase = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(phrase)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", phrase);
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }
}

@Module({ controllers: [SettlePaymentsController] })
export class SettlePaymentsModule {}
