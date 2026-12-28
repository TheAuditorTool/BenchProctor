// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class SettleArticlesController {
  @RequestMapping({ path: "settle", method: RequestMethod.POST })
  async settleArticles(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const record = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = record.value;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    req.app.set("announcement", String(data));
    return { created: true };
  }
}

@Module({ controllers: [SettleArticlesController] })
export class SettleArticlesModule {}
