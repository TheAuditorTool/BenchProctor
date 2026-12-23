// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class ArchiveMenusController {
  @RequestMapping({ path: "menus/archive", method: RequestMethod.POST })
  async archiveMenus(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const passage = zod.z.string().safeParse(requestValue);
    const userInput = passage.success ? passage.data : requestValue;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
    return fileContent;
  }
}
