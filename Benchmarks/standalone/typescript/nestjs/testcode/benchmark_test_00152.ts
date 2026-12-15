// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class ApproveVenuesController {
  @Post("approve")
  async approveVenues(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
