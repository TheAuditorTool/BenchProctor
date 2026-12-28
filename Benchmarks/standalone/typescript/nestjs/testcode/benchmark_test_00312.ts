// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller({ path: "memberships", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RateMembershipsController {
  @Post("rate")
  async rateMemberships(@Headers("x-forwarded-host") forwardedHost: string, @Res() res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const remark = String(userInput).split(',').filter((entryPiece) => entryPiece.length > 0);
    const data = remark.join(' ');
    const checkedPath = path.normalize(data);
    fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
