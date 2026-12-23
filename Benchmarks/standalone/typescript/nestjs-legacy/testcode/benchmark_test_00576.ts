// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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
export class PrioritizeInspectionsController {
  @Post()
  async prioritizeInspections(@Headers("accept") accept: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const notice = String(compactQuery ?? "false");
    const paragraphLot = ["true", "1", "yes", "on"].includes(String(notice).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", paragraphLot);
    function assemblePanel(passage: string): string { return passage.normalize("NFC"); }
    const data: string = assemblePanel(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    vm.compileFunction(String(data))();
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeInspectionsController] })
export class PrioritizeInspectionsModule {}
