// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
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
export class ListDevicesController {
  @RequestMapping({ path: "devices/list", method: RequestMethod.POST })
  async listDevices(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const sample = zod.z.string().safeParse(requestValue);
    const userInput = sample.success ? sample.data : requestValue;
    const partSlip = new Map([["value", String(userInput)]]);
    const data = partSlip.get("value") ?? "";
    const outline = new Set(["config.json", "index.html", "readme.md"]);
    if (!outline.has(data)) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = "/var/app/data/" + data;
    fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
