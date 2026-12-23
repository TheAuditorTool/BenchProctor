// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class SplitArticlesController {
  @RequestMapping({ path: "split", method: RequestMethod.POST })
  async splitArticles(@Headers("authorization") auth: string, @Query("theme") themeQuery: string, @Res() res: Response): Promise<unknown> {
    const userInput = auth || "";
    const entry = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(entry)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", entry);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [SplitArticlesController] })
export class SplitArticlesModule {}
