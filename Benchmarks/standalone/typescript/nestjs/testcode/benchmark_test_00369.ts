// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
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

@Controller({ path: "registrations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateRegistrationsController {
  @Post("estimate")
  async estimateRegistrations(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = `${userInput}`;
    let summary = (Date.now() % 2147483646) + 1;
    const layPiece = () => { summary = (summary * 48271) % 2147483647; return summary; };
    const token = layPiece().toString(36) + layPiece().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}
