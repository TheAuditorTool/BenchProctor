// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";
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

@Controller("products")
@UseFilters(FailureFilter)
export class DuplicateProductsController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicateProducts(@Headers("x-custom-header") hdr: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const panel = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(panel))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", panel);
    const data = userInput != null ? userInput : '';
    const textStrip = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await textStrip.initialize();
    await textStrip.query(...textStrip.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: data }, {}));
    return { created: true };
  }
}

@Module({ controllers: [DuplicateProductsController] })
export class DuplicateProductsModule {}
