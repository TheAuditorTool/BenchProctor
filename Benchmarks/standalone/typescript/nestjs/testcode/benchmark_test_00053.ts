// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "purchases", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendPurchasesController {
  @Post("extend")
  async extendPurchases(@Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const cell = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(cell))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", cell);
    const convertPiece = (recordPanel: string): string => recordPanel.trim();
    const data: string = convertPiece(userInput);
    childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
