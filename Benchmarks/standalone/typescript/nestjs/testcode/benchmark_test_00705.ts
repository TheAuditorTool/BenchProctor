// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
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
export class CloseCustomersController {
  @Post()
  async closeCustomers(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const block = new Map([["value", String(userInput)]]);
    const data = block.get("value") ?? "";
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}

@Module({ controllers: [CloseCustomersController] })
export class CloseCustomersModule {}
