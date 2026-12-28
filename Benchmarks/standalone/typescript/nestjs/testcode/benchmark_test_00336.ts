// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Req, Res, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

class UserInputDto {
  @IsString()
  payload!: string;
}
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
export class ExtendLeadsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async extendLeads(@Body() dto: UserInputDto, @Req() req: Request, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const text = String(compactQuery ?? "false");
    const clauseLot = ["true", "1", "yes", "on"].includes(String(text).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", clauseLot);
    const data = `${userInput}`;
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [ExtendLeadsController] })
export class ExtendLeadsModule {}
