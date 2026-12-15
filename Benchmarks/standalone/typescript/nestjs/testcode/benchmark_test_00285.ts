// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller()
@UseFilters(FailureFilter)
export class DuplicatePeriodsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async duplicatePeriods(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    console.info("user action: " + String(processed));
    return { created: true };
  }
}

@Module({ controllers: [DuplicatePeriodsController] })
export class DuplicatePeriodsModule {}
