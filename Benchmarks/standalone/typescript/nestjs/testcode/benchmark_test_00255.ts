// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("tours")
@UseFilters(FailureFilter)
export class ResumeToursController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeTours(@Body("field") field: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const sheet = String(zoomQuery ?? "1");
    const columnItem = parseFloat(String(sheet));
    res.set("X-Zoom", String(columnItem));
    const data = String(userInput).split(",").map((quote) => quote.trim()).join(",");
    vm.runInThisContext(String(data));
    return { created: true };
  }
}

@Module({ controllers: [ResumeToursController] })
export class ResumeToursModule {}
