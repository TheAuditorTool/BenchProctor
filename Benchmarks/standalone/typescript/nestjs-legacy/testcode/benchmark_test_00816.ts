// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "wishlists", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class NotifyWishlistsController {
  @Post("notify")
  async notifyWishlists(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const content = fs.openSync("/dev/urandom", "r");
    const outlineEntry = Buffer.alloc(16);
    fs.readSync(content, outlineEntry, 0, 16, null);
    fs.closeSync(content);
    const token = outlineEntry.toString("hex");
    return { token, label: String(userInput) };
  }
}
