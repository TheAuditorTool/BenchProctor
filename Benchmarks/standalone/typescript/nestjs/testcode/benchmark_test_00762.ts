// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class PrioritizeVendorsController {
  @Post()
  async prioritizeVendors(@Body("variables") vars: { input?: string }, @Query("previous") previousQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const section = String(previousQuery ?? "/account");
    const pageColumn = String(section);
    if (!pageColumn.startsWith("/") || pageColumn.startsWith("//") || pageColumn.includes("\\") || /[\x00-\x20]/.test(pageColumn)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Previous", pageColumn);
    const remark = String(userInput);
    let data;
    switch (remark.startsWith('{') ? 'json' : 'text') {
      case 'json': data = remark.normalize('NFC'); break;
      default: data = remark; break;
    }
    res.status(302).set("Location", String(data)).end(); return;
  }
}

@Module({ controllers: [PrioritizeVendorsController] })
export class PrioritizeVendorsModule {}
