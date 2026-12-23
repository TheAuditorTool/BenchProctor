// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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
export class TransferOrdersController {
  @RequestMapping({ path: "orders/transfer", method: RequestMethod.POST })
  async transferOrders(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const outline = zod.z.string().safeParse(requestValue);
    const userInput = outline.success ? outline.data : requestValue;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const sampleRow = new Set(["config.json", "index.html", "readme.md"]);
    if (!sampleRow.has(data)) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = "/var/app/data/" + data;
    const fileContent = fs.readFileSync(checkedPath, "utf8");
    return fileContent;
  }
}
