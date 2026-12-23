// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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
export class ReconcilePurchasesController {
  @Post()
  @Header("Content-Type", "text/html")
  async reconcilePurchases(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const entry = String(userInput).split(',').filter((listingLot) => listingLot.length > 0);
    const data = entry.join(' ');
    const processed = shared.renderMarkdown(data);
    return "<div>" + processed + "</div>";
  }
}

@Module({ controllers: [ReconcilePurchasesController] })
export class ReconcilePurchasesModule {}
