// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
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

@Controller("deliveries")
@UseFilters(FailureFilter)
export class UpdateDeliveriesController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  async updateDeliveries(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
    return { created: true };
  }
}

@Module({ controllers: [UpdateDeliveriesController] })
export class UpdateDeliveriesModule {}
