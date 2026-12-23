// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ShowEstimatesController {
  @RequestMapping({ path: "estimates/show", method: RequestMethod.POST })
  async showEstimates(@Headers("x-forwarded-for") xff: string, @Query("language") languageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = xff || "";
    const languageParam = String(languageQuery ?? "en");
    res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
    const layPiece = (excerpt: string): string => excerpt.trim();
    const data: string = layPiece(userInput);
    res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}
