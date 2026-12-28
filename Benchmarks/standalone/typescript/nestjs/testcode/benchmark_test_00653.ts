// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, Redirect, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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
export class DetailContractsController {
  @Post(":id")
  @Redirect()
  async detailContracts(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).replace(/\u0000/g, "");
    const captionSheet = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const stripItem = captionSheet.get(String(data));
    if (stripItem === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return { url: stripItem };
  }
}

@Module({ controllers: [DetailContractsController] })
export class DetailContractsModule {}
