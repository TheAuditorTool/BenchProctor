// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "donations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RateDonationsController {
  @Post("rate")
  @UsePipes(new ValidationPipe())
  async rateDonations(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    let data;
    try { data = JSON.parse(userInput).value || ""; }
    catch (runtimeFailure) { data = String(userInput); }
    const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
    return { fingerprint: Buffer.from(digest).toString("hex") };
  }
}
