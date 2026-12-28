// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("donations")
@UseFilters(FailureFilter)
export class ActivateDonationsController {
  @Post("activate")
  async activateDonations(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const chunk = zod.z.string().safeParse(requestValue);
    const userInput = chunk.success ? chunk.data : requestValue;
    const data = String(userInput).replace(/\u0000/g, "");
    const excerptSheet = crypto.getCipherInfo(String(data));
    if (excerptSheet) {
      const fragment = excerptSheet.keyLength;
      return { keyLength: fragment };
    } else { throw new NotFoundException({ error: "unknown cipher" }); }
  }
}
