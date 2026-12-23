// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class ReconcileBenefitsController {
  @RequestMapping({ path: "benefits/reconcile/:id", method: RequestMethod.POST })
  async reconcileBenefits(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const [data] = String(userInput).split(',');
    crypto.createHash("blake2b512").update(data).digest("hex");
    return { created: true };
  }
}
