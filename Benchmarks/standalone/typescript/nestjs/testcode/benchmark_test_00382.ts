// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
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
export class RankPaymentsController {
  @Post()
  async rankPayments(@Req() req: Request, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const quote = String(zoomQuery ?? "1");
    const columnBatch = parseFloat(String(quote));
    res.set("X-Zoom", String(columnBatch));
    const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
    const posting = parseFloat(String(data));
    childProcess.execFileSync(process.execPath, ["-e", String(posting)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}

@Module({ controllers: [RankPaymentsController] })
export class RankPaymentsModule {}
