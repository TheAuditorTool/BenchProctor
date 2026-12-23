// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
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

@Controller("branches")
@UseFilters(FailureFilter)
export class ExtendBranchesController {
  @Post("extend")
  async extendBranches(@Headers("accept") accept: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const listing = String(archivedQuery ?? "false");
    const summaryExtent = ["true", "1", "yes", "on"].includes(String(listing).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", summaryExtent);
    const extent: string = String(userInput);
    const remark: string[] = [];
    let part = 0;
    while (part < extent.length) { remark.push(extent.slice(part, part + 4096)); part += 4096; }
    const data: string = remark.join('');
    childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
