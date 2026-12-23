// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class PinProjectsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinProjects(@Body("item") item: { value?: string }, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = item?.value || "";
    const entry = String(zoneQuery ?? "UTC");
    const extentItem = childProcess.execFileSync("echo", [entry]).toString().trim();
    res.set("X-Zone", extentItem);
    const outline: string[] = [];
    for (const page of String(userInput).split(',')) { if (page !== '') { outline.push(page); } }
    const data: string = outline.join(',');
    childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [PinProjectsController] })
export class PinProjectsModule {}
