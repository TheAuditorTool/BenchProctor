// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("workorders")
@UseFilters(FailureFilter)
export class SplitWorkordersController {
  @RequestMapping({ path: "split", method: RequestMethod.POST })
  async splitWorkorders(@Body("variables") vars: { input?: string }, @Req() req: Request, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (vars?.input as string) || "";
    const extent = String(scaleQuery ?? "1.5");
    const pagePart = parseFloat(String(extent));
    res.set("X-Scale", String(pagePart));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [SplitWorkordersController] })
export class SplitWorkordersModule {}
