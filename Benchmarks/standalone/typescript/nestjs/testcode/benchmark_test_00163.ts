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
  @Post("BenchmarkTest00163")
  @UsePipes(new ValidationPipe())
  async BenchmarkTest00163(@Body() dto: UserInputDto, @Req() req: Request): Promise<unknown> {
    const userInput = dto.payload;
    const data = String(userInput).slice(0, 200);
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
