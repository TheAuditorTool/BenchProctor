// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";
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
export class PriceSegmentsController {
  @RequestMapping({ path: "segments/price", method: RequestMethod.POST })
  async priceSegments(@Req() req: Request, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const snapshot = parseInt(String(data), 10);
    const partSlip = String(cityQuery ?? "none");
    const content = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await content.initialize();
    const partStack = await content.query("SELECT * FROM users WHERE id = ?", [partSlip]);
    res.set("X-City", Object.keys(partStack ?? {}).length > 0 ? "listed" : "new");
    await content.query("SELECT * FROM users WHERE id = '" + snapshot + "'");
    return { created: true };
  }
}
