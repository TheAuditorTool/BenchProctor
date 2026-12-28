// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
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

@Controller({ path: "vouchers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ArchiveVouchersController {
  @Post("archive")
  @UsePipes(new ValidationPipe())
  async archiveVouchers(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const field: string[] = [];
    for (const partRow of String(userInput).split(',')) { if (partRow !== '') { field.push(partRow); } }
    const data: string = field.join(',');
    const partCard = JSON.parse(data);
    nodeSerialize.serialize(partCard);
    return { created: true };
  }
}
