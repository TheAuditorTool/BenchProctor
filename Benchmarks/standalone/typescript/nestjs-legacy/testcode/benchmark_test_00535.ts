// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "assets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PriceAssetsController {
  @Post("price")
  @UseInterceptors(AnyFilesInterceptor())
  async priceAssets(@Body("multipart_field") mf: string, @Res() res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const summary = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
    const userInput = summary.value;
    const headingStrip = userInput;
    const data = (headingStrip && headingStrip.length > 0) ? headingStrip : 'default';
    const checkedPath = path.normalize(data);
    fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
