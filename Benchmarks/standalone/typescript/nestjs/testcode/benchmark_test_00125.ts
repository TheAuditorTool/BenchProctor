// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class SuspendTripsController {
  @RequestMapping({ path: "trips/suspend", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async suspendTrips(@Body("multipart_field") mf: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const panel = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(panel))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", panel);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const pageTile = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    childProcess.execFileSync(process.execPath, ["-e", String(pageTile)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
