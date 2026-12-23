// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("dispatches")
@UseFilters(FailureFilter)
export class RescheduleDispatchesController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleDispatches(@Body("field") field: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const row = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(row))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", row);
    const segmentBatch: string[] = [];
    segmentBatch.push(String(userInput));
    const data = segmentBatch.join("");
    console.info("user action: " + String(data));
    return { created: true };
  }
}

@Module({ controllers: [RescheduleDispatchesController] })
export class RescheduleDispatchesModule {}
