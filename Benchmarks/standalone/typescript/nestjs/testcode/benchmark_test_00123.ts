// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class LockSegmentsController {
  @Post()
  async lockSegments(@Headers("authorization") auth: string, @Query("theme") themeQuery: string, @Res() res: Response): Promise<unknown> {
    const userInput = auth || "";
    const strip = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(strip)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", strip);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [LockSegmentsController] })
export class LockSegmentsModule {}
