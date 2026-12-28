// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "products", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishProductsController {
  @Post("publish")
  async publishProducts(@Headers("referer") referer: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const partRow = String(compactQuery ?? "false");
    const slotUnit = ["true", "1", "yes", "on"].includes(String(partRow).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", slotUnit);
    const data = decodeURIComponent(userInput);
    const quoteItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    childProcess.execFileSync(process.execPath, ["-e", String(quoteItem)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
