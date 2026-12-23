// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("shifts")
@UseFilters(FailureFilter)
export class ScheduleShiftsController {
  @RequestMapping({ path: "schedule", method: RequestMethod.POST })
  async scheduleShifts(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).split(",").map((paragraph) => paragraph.trim()).join(",");
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}

@Module({ controllers: [ScheduleShiftsController] })
export class ScheduleShiftsModule {}
