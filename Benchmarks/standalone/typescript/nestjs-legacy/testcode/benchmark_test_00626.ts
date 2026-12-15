// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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

@Controller({ path: "facilities", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ListFacilitiesController {
  @Post("list")
  @UsePipes(new ValidationPipe())
  async listFacilities(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    let profile;
    try { profile = JSON.parse(String(userInput)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    const city = String(profile?.address?.city ?? "").toUpperCase();
    return { city };
  }
}
