// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("warehouses")
@UseFilters(FailureFilter)
export class PinWarehousesController {
  @Post("pin")
  async pinWarehouses(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const [data] = String(userInput).split(',');
    const quantities = String(data).split(",").map(Number);
    if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { throw new BadRequestException({ error: "quantity out of range" }); }
    const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
    return { total };
  }
}
