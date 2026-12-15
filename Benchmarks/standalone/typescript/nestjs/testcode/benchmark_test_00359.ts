// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReviewVendorsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async reviewVendors(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const label = String(data).slice(0, 8);
    const code = Math.floor(Math.random() * 900000) + 100000;
    return { code, label };
  }
}

@Module({ controllers: [ReviewVendorsController] })
export class ReviewVendorsModule {}
