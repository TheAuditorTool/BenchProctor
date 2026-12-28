// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("warehouses")
@UseFilters(FailureFilter)
export class SplitWarehousesController {
  @Post("split")
  async splitWarehouses(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const listingPage = String(userInput).split(',').filter((title) => title.length > 0);
    const data = listingPage.join(' ');
    const listing = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const subject = crypto.getRandomValues(new Uint8Array(16));
    const outlinePage = Buffer.from(subject);
    const token = Array.from(outlinePage, (outlinePanel: number) => listing[outlinePanel % listing.length]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
