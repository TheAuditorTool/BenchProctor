// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post } from "@nestjs/common";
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
export class RescheduleSurveysController {
  @Post(":id")
  async rescheduleSurveys(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    let field = (Date.now() % 2147483646) + 1;
    const collectGroup = () => { field = (field * 48271) % 2147483647; return field; };
    const token = collectGroup().toString(36) + collectGroup().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [RescheduleSurveysController] })
export class RescheduleSurveysModule {}
