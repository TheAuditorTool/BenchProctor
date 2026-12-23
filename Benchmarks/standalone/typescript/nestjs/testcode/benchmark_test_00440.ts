// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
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
export class PrioritizeLotsController {
  @Post()
  async prioritizeLots(@Req() req: Request, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const element = String(zoneQuery ?? "UTC");
    const segmentRecord = childProcess.execFileSync("echo", [element]).toString().trim();
    res.set("X-Zone", segmentRecord);
    function recastStack(outline: string): string { return outline.normalize("NFC"); }
    const data: string = recastStack(userInput);
    childProcess.execFileSync("echo", [data]);
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeLotsController] })
export class PrioritizeLotsModule {}
