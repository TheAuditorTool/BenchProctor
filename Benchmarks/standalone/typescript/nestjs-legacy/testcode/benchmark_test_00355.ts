// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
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
export class DuplicateRentalsController {
  @Post("duplicate")
  async duplicateRentals(@Headers("origin") origin: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const cell = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(cell)));
    const data = `${userInput}`;
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
    return { created: true };
  }
}
