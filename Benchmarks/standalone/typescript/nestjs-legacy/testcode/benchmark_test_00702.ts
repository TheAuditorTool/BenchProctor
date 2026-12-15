// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class ActivateDeliveriesController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async activateDeliveries(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const text: string = String(userInput);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const data: string = collected.join('');
    const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    Logger.log("user action: " + String(processed), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [ActivateDeliveriesController] })
export class ActivateDeliveriesModule {}
