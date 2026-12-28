// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

class UserInputDto {
  @IsString()
  payload!: string;
}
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
export class SubmitMembershipsController {
  @RequestMapping({ path: "memberships/submit", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async submitMemberships(@Body() dto: UserInputDto, @Query("probe") probeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const title = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(title);
    const userInput = title.value;
    const chunkBatch = String(probeQuery ?? "ls");
    if (!["ls", "cat", "date", "whoami"].includes(chunkBatch)) { throw new ForbiddenException({error:'forbidden'}); }
    res.set("X-Probe", chunkBatch);
    let data;
    try { data = JSON.parse(userInput).value || ""; }
    catch (storeException) { data = String(userInput); }
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}
