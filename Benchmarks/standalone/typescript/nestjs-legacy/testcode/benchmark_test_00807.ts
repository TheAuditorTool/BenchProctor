// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "collections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PlanCollectionsController {
  @Post("plan")
  async planCollections(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const recordCount = parseInt(String(data), 10);
    if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { throw new BadRequestException({ error: "result out of range" }); }
    const offsets = new Uint32Array(recordCount * 16);
    return { slots: offsets.length };
  }
}
