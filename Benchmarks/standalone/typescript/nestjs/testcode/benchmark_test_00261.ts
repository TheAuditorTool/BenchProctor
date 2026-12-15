// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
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

@Controller({ path: "products", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReopenProductsController {
  @Post("reopen")
  async reopenProducts(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = nodeUtil.format("%s", userInput);
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
    if (!(total >= -2147483648 && total <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    return { total };
  }
}
