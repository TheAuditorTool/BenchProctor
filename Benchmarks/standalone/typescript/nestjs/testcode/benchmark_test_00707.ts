// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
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

@Controller("installments")
@UseFilters(FailureFilter)
export class FinalizeInstallmentsController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeInstallments(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = nodeUtil.format("%s", userInput);
    const recordCount = parseInt(String(data), 10);
    const extent = (recordCount * 64) >>> 0;
    if (extent !== recordCount * 64) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(extent);
    return { allocated: table.byteLength };
  }
}

@Module({ controllers: [FinalizeInstallmentsController] })
export class FinalizeInstallmentsModule {}
