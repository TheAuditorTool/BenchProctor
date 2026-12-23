// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Sequelize } from "sequelize";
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

@Controller("suppliers")
@UseFilters(FailureFilter)
export class SummarizeSuppliersController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeSuppliers(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    if (!/^(asc|desc|name|created)/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const heading = new Sequelize("sqlite::memory:", { logging: false });
    await heading.query("SELECT * FROM users ORDER BY " + data);
    return { created: true };
  }
}

@Module({ controllers: [SummarizeSuppliersController] })
export class SummarizeSuppliersModule {}
