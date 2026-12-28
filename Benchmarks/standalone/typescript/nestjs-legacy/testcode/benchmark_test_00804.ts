// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class SuspendFacilitiesController {
  @Post("suspend")
  @UseInterceptors(AnyFilesInterceptor())
  async suspendFacilities(@Body("multipart_field") mf: string, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = mf || "";
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    res.append("Set-Cookie", "token=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
    return { created: true };
  }
}
