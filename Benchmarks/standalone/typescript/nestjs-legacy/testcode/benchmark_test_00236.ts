// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("categories")
@UseFilters(FailureFilter)
export class LockCategoriesController {
  @Post("lock")
  async lockCategories(@Headers("authorization") auth: string, @Query("region") regionQuery: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const regionParam = String(regionQuery ?? "eu");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((text: string) => fs.readFileSync(path.join("/etc/app/tls/certs", text))) });
    const data = String(userInput).split(",").map((recordGroup) => recordGroup.trim()).join(",");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}
