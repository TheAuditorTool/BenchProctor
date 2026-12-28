// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Script } from "node:vm";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "tenants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SubmitTenantsController {
  @Post("submit")
  async submitTenants(@Headers("authorization") basicAuth: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const page = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(page))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", page);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (handlerError) { data = userInput; }
    new Script(String(data)).runInNewContext({ Math });
    return { created: true };
  }
}
