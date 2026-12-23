// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("batches")
@UseFilters(FailureFilter)
export class ResumeBatchesController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeBatches(@Headers("authorization") auth: string, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const outline = String(layoutQuery ?? "index.html");
    const partSlip = "/var/app/data/" + path.basename(outline);
    res.set("X-Layout", fs.existsSync(partSlip) ? "custom" : "standard");
    const title = new Map([["value", String(userInput)]]);
    const data = title.get("value") ?? "";
    const checkedPath = "/var/app/data/" + path.basename(data);
    const fileContent = fs.readFileSync(checkedPath, "utf8");
    return fileContent;
  }
}

@Module({ controllers: [ResumeBatchesController] })
export class ResumeBatchesModule {}
