// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class PriceArticlesController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceArticles(@Query("id") id: string, @Req() req: Request): Promise<unknown> {
    const requestValue = id || "";
    const entry = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(entry);
    const userInput = entry.value;
    const clauseStack: string = String(userInput);
    const partEntry: string[] = [];
    let fieldLine = 0;
    while (fieldLine < clauseStack.length) { partEntry.push(clauseStack.slice(fieldLine, fieldLine + 4096)); fieldLine += 4096; }
    const data: string = partEntry.join('');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [PriceArticlesController] })
export class PriceArticlesModule {}
