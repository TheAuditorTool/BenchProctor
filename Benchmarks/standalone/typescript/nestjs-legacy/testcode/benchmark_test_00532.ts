// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelLeasesController {
  @RequestMapping({ path: "leases/cancel", method: RequestMethod.POST })
  async cancelLeases(@Headers("referer") referer: string, @Req() req: Request, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const portion = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
    const userInput = portion.value;
    const clauseField = String(zoomQuery ?? "1");
    const snapshot = parseFloat(String(clauseField));
    res.set("X-Zoom", String(snapshot));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}
