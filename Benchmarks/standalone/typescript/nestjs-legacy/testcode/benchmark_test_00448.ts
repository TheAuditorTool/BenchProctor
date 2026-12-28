// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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
export class ExtendBatchesController {
  @Post()
  async extendBatches(@Headers("accept") accept: string, @Req() req: Request): Promise<unknown> {
    const userInput = accept || "";
    if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { throw new BadRequestException({error:"invalid"}); }
    req.app.set("announcement", String(userInput));
    return { created: true };
  }
}

@Module({ controllers: [ExtendBatchesController] })
export class ExtendBatchesModule {}
