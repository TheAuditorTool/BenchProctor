// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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
export class DuplicateCartsController {
  @Post()
  async duplicateCarts(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const block = userInput;
    const data = (block && block.length > 0) ? block : 'default';
    const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
    return { domain };
  }
}

@Module({ controllers: [DuplicateCartsController] })
export class DuplicateCartsModule {}
