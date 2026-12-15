// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "ratings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ApproveRatingsController {
  @Post("approve")
  async approveRatings(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
    if (!(total >= -2147483648 && total <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    return { total };
  }
}
