// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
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

@Controller("payments")
@UseFilters(FailureFilter)
export class TransferPaymentsController {
  @Post("transfer")
  @UsePipes(new ValidationPipe())
  async transferPayments(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    function assembleExtent(phrase: string): string { return phrase.normalize("NFC"); }
    const data: string = assembleExtent(userInput);
    await fetch(String(data), { redirect: "manual" });
    return { created: true };
  }
}
