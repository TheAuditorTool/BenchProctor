// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("carriers")
@UseFilters(FailureFilter)
export class EstimateCarriersController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateCarriers(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const recordCount = parseInt(String(data), 10);
    const listing = (recordCount * 64) >>> 0;
    if (listing !== recordCount * 64) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(listing);
    return { allocated: table.byteLength };
  }
}

@Module({ controllers: [EstimateCarriersController] })
export class EstimateCarriersModule {}
