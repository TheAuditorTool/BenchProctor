// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "events", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ArchiveEventsController {
  @Post("archive")
  async archiveEvents(@Headers("accept") accept: string, @Query("sid") sidQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const sidParam = String(sidQuery ?? "");
    if (sidParam) {
      res.cookie("sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
    }
    const tileUnit = String(userInput);
    let data;
    switch (tileUnit.startsWith('{') ? 'json' : 'text') {
      case 'json': data = tileUnit.normalize('NFC'); break;
      default: data = tileUnit; break;
    }
    res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    return { created: true };
  }
}
