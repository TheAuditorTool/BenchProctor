// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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

@Controller({ path: "programs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReopenProgramsController {
  @Post("reopen")
  @UsePipes(new ValidationPipe())
  async reopenPrograms(@Body() dto: UserInputDto, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.cookie("__Secure-session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
    }
    const data = nodeUtil.format("%s", userInput);
    res.cookie("token", data, { httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}
