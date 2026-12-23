// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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
export class PinLotsController {
  @Post()
  async pinLots(@Headers("host") host: string, @Req() req: Request, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = host || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const cell = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(cell)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", cell);
    const [data] = String(userInput).split(',');
    const extentLine = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.set("announcement", String(extentLine));
    return { created: true };
  }
}

@Module({ controllers: [PinLotsController] })
export class PinLotsModule {}
