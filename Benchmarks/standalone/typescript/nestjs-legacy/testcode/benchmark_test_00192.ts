// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, UsePipes, ValidationPipe } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("benchmark")
@UseFilters(FailureFilter)
export class BenchmarkController {
  @Post("BenchmarkTest00192")
  @UsePipes(new ValidationPipe())
  async BenchmarkTest00192(@Body() dto: UserInputDto, @Req() req: Request): Promise<unknown> {
    const userInput = dto.payload;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { parts.push(token); }
    const data: string = parts.join(',');
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}
