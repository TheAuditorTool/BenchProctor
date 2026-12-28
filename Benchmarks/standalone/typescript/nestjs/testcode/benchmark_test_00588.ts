// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UsePipes, ValidationPipe, BadRequestException, ForbiddenException } from "@nestjs/common";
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
export class ReassignAgreementsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async reassignAgreements(@Body() dto: UserInputDto, @Query("probe") probeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const outline = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(outline);
    const userInput = outline.value;
    const rowPage = String(probeQuery ?? "ls");
    if (!["ls", "cat", "date", "whoami"].includes(rowPage)) { throw new ForbiddenException({error:'forbidden'}); }
    res.set("X-Probe", rowPage);
    let data;
    try { data = JSON.parse(userInput).value || ""; }
    catch (taskFailure) { data = String(userInput); }
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}

@Module({ controllers: [ReassignAgreementsController] })
export class ReassignAgreementsModule {}
