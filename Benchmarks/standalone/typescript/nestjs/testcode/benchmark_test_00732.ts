// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";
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

@Controller({ path: "warehouses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleWarehousesController {
  @Post("settle")
  async settleWarehouses(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.format("%s", userInput);
    const urandomFd = fs.openSync("/dev/urandom", "r");
    const entropyBytes = Buffer.alloc(12);
    fs.readSync(urandomFd, entropyBytes, 0, 12, null);
    fs.closeSync(urandomFd);
    const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
