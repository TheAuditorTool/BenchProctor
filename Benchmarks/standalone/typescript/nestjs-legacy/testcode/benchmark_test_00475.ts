// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("kits")
@UseFilters(FailureFilter)
export class PriceKitsController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceKits(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const content = userInput;
    const data = (content && content.length > 0) ? content : 'default';
    const recordCount = parseInt(String(data), 10);
    const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
    return { slots: offsets.length };
  }
}

@Module({ controllers: [PriceKitsController] })
export class PriceKitsModule {}
