// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class PricePledgesController {
  @RequestMapping({ path: "pledges/price", method: RequestMethod.POST })
  async pricePledges(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const entry = zod.z.string().safeParse(requestValue);
    const userInput = entry.success ? entry.data : requestValue;
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((cardSlip: string) => fs.readFileSync(path.join("/etc/app/tls/certs", cardSlip)));
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
    return { created: true };
  }
}
