// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, UseInterceptors } from "@nestjs/common";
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

@Controller("timesheets")
@UseFilters(FailureFilter)
export class ResumeTimesheetsController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async resumeTimesheets(@Body("multipart_field") mf: string, @Query("currency") currencyQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = mf || "";
    const currencyParam = String(currencyQuery ?? "eur");
    res.cookie("__Host-currency", currencyParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    const excerpt = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = excerpt.value;
    res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [ResumeTimesheetsController] })
export class ResumeTimesheetsModule {}
