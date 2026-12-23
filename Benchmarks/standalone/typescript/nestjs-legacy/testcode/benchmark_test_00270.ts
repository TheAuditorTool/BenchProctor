// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelVouchersController {
  @RequestMapping({ path: "vouchers/cancel", method: RequestMethod.POST })
  async cancelVouchers(@Headers("authorization") auth: string, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const tileItem = String(layoutQuery ?? "index.html");
    const passage = "/var/app/data/" + path.basename(tileItem);
    res.set("X-Layout", fs.existsSync(passage) ? "custom" : "standard");
    const note = new Map([["value", String(userInput)]]);
    const data = note.get("value") ?? "";
    const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
    return fileContent;
  }
}
