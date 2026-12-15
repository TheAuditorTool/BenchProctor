// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class ActivateClinicsController {
  @Post()
  async activateClinics(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const requested = parseInt(data, 10);
    const wrapped = requested + 1;
    if (!(wrapped >= -2147483648 && wrapped <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(wrapped);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [ActivateClinicsController] })
export class ActivateClinicsModule {}
