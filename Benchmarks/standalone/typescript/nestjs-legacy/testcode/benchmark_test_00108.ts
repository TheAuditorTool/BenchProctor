// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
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

@Controller("discounts")
@UseFilters(FailureFilter)
export class ScheduleDiscountsController {
  @Post("schedule/:id")
  async scheduleDiscounts(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const note = zod.z.string().safeParse(requestValue);
    const userInput = note.success ? note.data : requestValue;
    const assembleColumn = (pieceField: string): string => pieceField.trim();
    const data: string = assembleColumn(userInput);
    console.info("user action: " + String(data));
    return { created: true };
  }
}
