// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as net from "net";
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

@Controller("milestones")
@UseFilters(FailureFilter)
export class UpdateMilestonesController {
  @Post("update")
  async updateMilestones(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const element: string = String(userInput);
    const slotPage: string[] = [];
    let sheet = 0;
    while (sheet < element.length) { slotPage.push(element.slice(sheet, sheet + 4096)); sheet += 4096; }
    const data: string = slotPage.join('');
    net.connect(80, new URL(String(data)).hostname);
    return { created: true };
  }
}
