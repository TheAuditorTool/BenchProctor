// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("installments")
@UseFilters(FailureFilter)
export class BatchInstallmentsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async batchInstallments(@Body("multipart_field") mf: string, @Query("tenant") tenantQuery: string): Promise<unknown> {
    const userInput = mf || "";
    const tenantParam = String(tenantQuery ?? "main");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
    const data = decodeURIComponent(userInput);
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [BatchInstallmentsController] })
export class BatchInstallmentsModule {}
