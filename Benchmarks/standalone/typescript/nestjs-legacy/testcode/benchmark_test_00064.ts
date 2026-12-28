// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "warehouses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyWarehousesController {
  @Post("tally")
  @UseInterceptors(AnyFilesInterceptor())
  async tallyWarehouses(@Body("multipart_field") mf: string, @Query("device") deviceQuery: string): Promise<unknown> {
    const userInput = mf || "";
    const snapshot = String(deviceQuery ?? "unknown");
    const textItem = String(snapshot).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("device " + textItem);
    const itemLine = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = itemLine.value;
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(data));
    return { created: true };
  }
}
