// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "patients", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class MergePatientsController {
  @Post("merge")
  async mergePatients(@Body("field") field: string, @Req() req: Request): Promise<unknown> {
    const userInput = field || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.set("announcement", String(data));
    return { created: true };
  }
}
