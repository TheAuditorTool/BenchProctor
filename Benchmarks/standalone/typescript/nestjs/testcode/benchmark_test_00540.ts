// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("segments")
@UseFilters(FailureFilter)
export class PlanSegmentsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planSegments(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const quantities = String(data).split(",").map(Number);
    if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { throw new BadRequestException({ error: "quantity out of range" }); }
    const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
    return { total };
  }
}

@Module({ controllers: [PlanSegmentsController] })
export class PlanSegmentsModule {}
