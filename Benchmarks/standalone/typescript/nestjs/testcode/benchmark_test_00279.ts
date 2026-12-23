// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("tenants")
@UseFilters(FailureFilter)
export class CancelTenantsController {
  @Post("cancel")
  @UseInterceptors(AnyFilesInterceptor())
  async cancelTenants(@Body("multipart_field") mf: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const quote = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(quote))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", quote);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}
