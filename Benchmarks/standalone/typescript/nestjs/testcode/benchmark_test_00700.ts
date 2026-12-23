// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("assets")
@UseFilters(FailureFilter)
export class TallyAssetsController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyAssets(@Body("field") field: string, @Req() req: Request): Promise<unknown> {
    const userInput = field || "";
    const sheet = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = sheet.value;
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [TallyAssetsController] })
export class TallyAssetsModule {}
