// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "fleets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PlanFleetsController {
  @Post("plan/:id")
  async planFleets(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const strip: string[] = [];
    strip.push(String(userInput));
    const data = strip.join("");
    const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
    return { token };
  }
}
