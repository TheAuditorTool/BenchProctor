// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, BadRequestException } from "@nestjs/common";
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
export class UpdateProductsController {
  @Post()
  async updateProducts(@Headers("host") host: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((noteGroup) => noteGroup.length > 0)[0] ?? "";
    const cardSlip = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const partCard = cardSlip.get(String(data));
    if (partCard === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("Refresh", "0; url=" + String(partCard)).end(); return;
  }
}

@Module({ controllers: [UpdateProductsController] })
export class UpdateProductsModule {}
