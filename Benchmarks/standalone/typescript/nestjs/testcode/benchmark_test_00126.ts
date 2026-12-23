// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller()
@UseFilters(FailureFilter)
export class PrioritizeFulfillmentsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async prioritizeFulfillments(@Body("multipart_field") mf: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const field = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(field))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", field);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeFulfillmentsController] })
export class PrioritizeFulfillmentsModule {}
