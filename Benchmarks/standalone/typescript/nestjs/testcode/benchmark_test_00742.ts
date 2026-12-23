// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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
export class FinalizeWarrantiesController {
  @Post()
  @Header("Content-Type", "text/html")
  async finalizeWarranties(@Body("item") item: { value?: string }, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const piece = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(piece))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", piece);
    const data = `${userInput}`;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }
}

@Module({ controllers: [FinalizeWarrantiesController] })
export class FinalizeWarrantiesModule {}
