// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("warehouses")
@UseFilters(FailureFilter)
export class PrioritizeWarehousesController {
  @Post("prioritize")
  async prioritizeWarehouses(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const page = String(userInput);
    const quoteGroup = Object.freeze({ payload: page, size: Buffer.byteLength(page) });
    if (quoteGroup.size > 1048576) { throw new RangeError("payload too large"); }
    const data = quoteGroup.payload;
    const quantity = parseInt(String(data), 10);
    if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    const record = Buffer.alloc(8);
    record.writeInt32BE(quantity * 1999, 4);
    return { record: record.toString("hex") };
  }
}
