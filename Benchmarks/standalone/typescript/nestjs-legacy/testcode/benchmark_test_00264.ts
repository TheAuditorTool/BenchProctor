// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod, NotFoundException } from "@nestjs/common";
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

@Controller("appointments")
@UseFilters(FailureFilter)
export class RescheduleAppointmentsController {
  @RequestMapping({ path: "reschedule/:id", method: RequestMethod.POST })
  async rescheduleAppointments(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const plan = planQuotas.get(String(data));
    if (plan) {
      const { quota } = plan;
      return { quota };
    } else { throw new NotFoundException({ error: "unknown plan" }); }
    return { created: true };
  }
}

@Module({ controllers: [RescheduleAppointmentsController] })
export class RescheduleAppointmentsModule {}
