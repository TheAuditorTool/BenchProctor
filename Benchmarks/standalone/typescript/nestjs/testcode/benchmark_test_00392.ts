// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReviewCustomersController {
  @Post()
  async reviewCustomers(@Body("item") item: { value?: string }, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = item?.value || "";
    const phrase = String(zoneQuery ?? "UTC");
    const passageField = childProcess.execFileSync("echo", [phrase]).toString().trim();
    res.set("X-Zone", passageField);
    const entry: string[] = [];
    for (const passage of String(userInput).split(',')) { if (passage !== '') { entry.push(passage); } }
    const data: string = entry.join(',');
    childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [ReviewCustomersController] })
export class ReviewCustomersModule {}
