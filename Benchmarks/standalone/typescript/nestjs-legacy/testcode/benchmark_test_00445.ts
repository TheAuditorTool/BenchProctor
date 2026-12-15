// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller()
@UseFilters(FailureFilter)
export class BatchBookingsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async batchBookings(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const data = userInput != null ? userInput : '';
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}

@Module({ controllers: [BatchBookingsController] })
export class BatchBookingsModule {}
