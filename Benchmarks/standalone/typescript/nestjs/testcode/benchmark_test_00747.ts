// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class ReviewAllocationsController {
  @Post()
  async reviewAllocations(@Headers("x-forwarded-host") forwardedHost: string, @Res() res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tile = String(userInput).split(',').filter((titleStrip) => titleStrip.length > 0);
    const data = tile.join(' ');
    const detailStrip = new Set(["config.json", "index.html", "readme.md"]);
    if (!detailStrip.has(data)) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = "/var/app/data/" + data;
    fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [ReviewAllocationsController] })
export class ReviewAllocationsModule {}
