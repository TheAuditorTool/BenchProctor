// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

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
export class ConfirmRegistrationsController {
  @Post(":id")
  async confirmRegistrations(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const outline = zod.z.string().safeParse(requestValue);
    const userInput = outline.success ? outline.data : requestValue;
    const entryTile = userInput;
    const data = (entryTile && entryTile.length > 0) ? entryTile : 'default';
    if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [ConfirmRegistrationsController] })
export class ConfirmRegistrationsModule {}
