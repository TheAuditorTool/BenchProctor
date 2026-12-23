// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope, StreamableFile, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "drivers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PrioritizeDriversController {
  @Post("prioritize/:id")
  async prioritizeDrivers(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const sample = zod.z.string().safeParse(requestValue);
    const userInput = sample.success ? sample.data : requestValue;
    const data = String(userInput).split(",").map((listingPage) => listingPage.trim()).join(",");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}
