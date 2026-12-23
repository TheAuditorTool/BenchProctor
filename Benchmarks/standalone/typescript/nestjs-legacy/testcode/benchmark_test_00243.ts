// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class RescheduleTasksController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async rescheduleTasks(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const data = String(userInput).split(",").map((outline) => outline.trim()).join(",");
    const partColumn = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!partColumn.success) { throw new BadRequestException({error:"invalid"}); }
    const sentence = partColumn.data;
    process.stderr.write("user action: " + String(sentence) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [RescheduleTasksController] })
export class RescheduleTasksModule {}
