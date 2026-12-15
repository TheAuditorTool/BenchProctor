// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Req } from "@nestjs/common";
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
export class RankCustomersController {
  @Post()
  async rankCustomers(@Body("field") field: string, @Req() req: Request): Promise<unknown> {
    const userInput = field || "";
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [RankCustomersController] })
export class RankCustomersModule {}
