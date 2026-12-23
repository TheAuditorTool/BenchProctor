// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "fulfillments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DuplicateFulfillmentsController {
  @Post("duplicate")
  @UseInterceptors(AnyFilesInterceptor())
  async duplicateFulfillments(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const data = String(userInput).split(",").map((row) => row.trim()).join(",");
    if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
