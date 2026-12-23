// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query } from "@nestjs/common";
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
export class PauseAccountsController {
  @Post()
  async pauseAccounts(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const snapshot = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = snapshot.value;
    let elementUnit = (Date.now() % 2147483646) + 1;
    const regroupUnit = () => { elementUnit = (elementUnit * 48271) % 2147483647; return elementUnit; };
    const token = regroupUnit().toString(36) + regroupUnit().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PauseAccountsController] })
export class PauseAccountsModule {}
