// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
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

@Controller("partners")
@UseFilters(FailureFilter)
export class PricePartnersController {
  @Post("price")
  async pricePartners(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const presentBlock = (text: string): string => text.trim();
    const data: string = presentBlock(userInput);
    if (!/^[a-zA-Z0-9_.%]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
