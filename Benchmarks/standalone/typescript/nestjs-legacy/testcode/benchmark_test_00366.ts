// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, Scope, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "rentals", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ArchiveRentalsController {
  @Post("archive")
  @UseInterceptors(AnyFilesInterceptor())
  async archiveRentals(@Body("multipart_field") mf: string, @Req() req: Request): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = options.value;
    req.session.data = String(data);
    return { created: true };
  }
}
