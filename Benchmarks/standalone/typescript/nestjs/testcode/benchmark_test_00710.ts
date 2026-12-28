// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, StreamableFile, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "plans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailPlansController {
  @Post("detail")
  async detailPlans(@Headers("x-forwarded-host") forwardedHost: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const phrase = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(phrase);
    const userInput = phrase.value;
    const sectionLeaf = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(sectionLeaf))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", sectionLeaf);
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
