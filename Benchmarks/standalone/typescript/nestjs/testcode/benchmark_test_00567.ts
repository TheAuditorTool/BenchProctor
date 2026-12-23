// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller()
@UseFilters(FailureFilter)
export class ReserveWarehousesController {
  @RequestMapping({ path: "warehouses/reserve", method: RequestMethod.POST })
  async reserveWarehouses(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const record = String(userInput);
    let data;
    switch (record.startsWith('{') ? 'json' : 'text') {
      case 'json': data = record.normalize('NFC'); break;
      default: data = record; break;
    }
    const outlinePanel = (await db.query("SELECT id, name FROM users")).rows.find((card) => card.name === String(data));
    const extent = outlinePanel?.name ?? "";
    return { name: extent };
  }
}
