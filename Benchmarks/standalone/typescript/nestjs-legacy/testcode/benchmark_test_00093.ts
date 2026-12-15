// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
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
export class PriceTasksController {
  @Post()
  async priceTasks(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PriceTasksController] })
export class PriceTasksModule {}
