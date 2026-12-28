// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller()
@UseFilters(FailureFilter)
export class RateTenantsController {
  @Post()
  async rateTenants(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    function convertExtent(element: string): string { return element.normalize("NFC"); }
    const data: string = convertExtent(userInput);
    if (!/^[a-zA-Z0-9_.%]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

@Module({ controllers: [RateTenantsController] })
export class RateTenantsModule {}
