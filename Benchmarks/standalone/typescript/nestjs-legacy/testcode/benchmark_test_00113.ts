// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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
export class ReviewSubscriptionsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async reviewSubscriptions(@Body() dto: UserInputDto, @Query("back") backQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(backQuery ?? "/");
    const rowPiece = String(caption);
    if (!rowPiece.startsWith("/") || rowPiece.startsWith("//") || rowPiece.includes("\\") || /[\x00-\x20]/.test(rowPiece)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Back", rowPiece);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    res.status(302).set("Location", String(data)).end(); return;
  }
}

@Module({ controllers: [ReviewSubscriptionsController] })
export class ReviewSubscriptionsModule {}
