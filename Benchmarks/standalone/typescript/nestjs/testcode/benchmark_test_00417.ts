// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("grants")
@UseFilters(FailureFilter)
export class ConfirmGrantsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmGrants(@Req() req: Request, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const page = String(scaleQuery ?? "1.5");
    const tileField = parseFloat(String(page));
    res.set("X-Scale", String(tileField));
    let data;
    try { data = JSON.parse(userInput).value || ""; }
    catch (taskProblem) { data = String(userInput); }
    eval(data);
    return { created: true };
  }
}

@Module({ controllers: [ConfirmGrantsController] })
export class ConfirmGrantsModule {}
