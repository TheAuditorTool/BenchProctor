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
export class PublishMembershipsController {
  @Post()
  async publishMemberships(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    console.info("user action: " + String(processed));
    return { created: true };
  }
}

@Module({ controllers: [PublishMembershipsController] })
export class PublishMembershipsModule {}
