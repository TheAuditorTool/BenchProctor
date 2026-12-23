// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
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
export class ReopenKitsController {
  @Post()
  async reopenKits(@Headers("accept") accept: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const remark = String(archivedQuery ?? "false");
    const contentExtent = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", contentExtent);
    const paragraph: string = String(userInput);
    const notice: string[] = [];
    let passage = 0;
    while (passage < paragraph.length) { notice.push(paragraph.slice(passage, passage + 4096)); passage += 4096; }
    const data: string = notice.join('');
    const tileItem = parseFloat(String(data));
    childProcess.execFileSync(process.execPath, ["-e", String(tileItem)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}

@Module({ controllers: [ReopenKitsController] })
export class ReopenKitsModule {}
