// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class ConfirmShiftsController {
  @RequestMapping({ path: "shifts/confirm", method: RequestMethod.POST })
  async confirmShifts(@Body("variables") vars: { input?: string }, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const summary = String(layoutQuery ?? "index.html");
    let remarkSheet = "";
    try { remarkSheet = fs.realpathSync(path.resolve("/var/app/data", summary)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!remarkSheet.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Layout", fs.existsSync(remarkSheet) ? "custom" : "standard");
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.unlinkSync(checkedPath);
    return { created: true };
  }
}
