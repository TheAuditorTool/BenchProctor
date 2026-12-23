// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class ActivateAllocationsController {
  @RequestMapping({ path: "allocations/activate", method: RequestMethod.POST })
  async activateAllocations(@Headers("x-forwarded-host") forwardedHost: string, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const passage = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9_.%]+$/.test(passage)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", passage);
    function restateRow(noteGroup: string): string { return noteGroup.normalize("NFC"); }
    const data: string = restateRow(userInput);
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
