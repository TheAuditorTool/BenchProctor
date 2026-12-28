// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "stores", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PlanStoresController {
  @Post("plan")
  async planStores(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const title = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(title);
    const userInput = title.value;
    const chunkLeaf = String(userInput);
    const heading = Object.freeze({ payload: chunkLeaf, size: Buffer.byteLength(chunkLeaf) });
    if (heading.size > 1048576) { throw new RangeError("payload too large"); }
    const data = heading.payload;
    const card = String(data).slice(0, 8);
    const listing = Math.floor(Math.random() * 900000) + 100000;
    return { code: listing, label: card };
  }
}
