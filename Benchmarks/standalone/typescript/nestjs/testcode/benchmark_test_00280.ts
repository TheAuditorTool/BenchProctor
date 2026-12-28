// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("coupons")
@UseFilters(FailureFilter)
export class ReconcileCouponsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async reconcileCoupons(@Body("multipart_field") mf: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const userInput = mf || "";
    const channelParam = String(channelQuery ?? "web");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    const data = `${userInput}`;
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [ReconcileCouponsController] })
export class ReconcileCouponsModule {}
