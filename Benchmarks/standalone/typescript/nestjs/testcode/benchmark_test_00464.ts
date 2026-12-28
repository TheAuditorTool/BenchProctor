// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import lodash from "lodash";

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
export class ApproveAppointmentsController {
  @RequestMapping({ path: "appointments/approve", method: RequestMethod.POST })
  async approveAppointments(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const heading: string[] = [];
    const adaptPage = (contentTile: string): void => { heading.push(contentTile); };
    String(userInput).split("\n").forEach(adaptPage);
    const data: string = heading.join("\n");
    const tile = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = lodash.shuffle([...tile]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
