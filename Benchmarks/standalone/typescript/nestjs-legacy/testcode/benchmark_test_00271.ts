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
export class PublishCollectionsController {
  @Post()
  async publishCollections(@Headers("host") host: string, @Req() req: Request, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = host || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const snapshot = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(snapshot)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", snapshot);
    const [data] = String(userInput).split(',');
    req.app.set("announcement", String(data));
    return { created: true };
  }
}

@Module({ controllers: [PublishCollectionsController] })
export class PublishCollectionsModule {}
