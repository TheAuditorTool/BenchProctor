// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class ScheduleSeasonsController {
  @Post()
  async scheduleSeasons(@Body("item") item: { value?: string }, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = item?.value || "";
    const portion = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(portion))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", portion);
    if (!["ls", "cat", "date", "whoami"].includes(userInput)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + userInput);
    return { created: true };
  }
}

@Module({ controllers: [ScheduleSeasonsController] })
export class ScheduleSeasonsModule {}
