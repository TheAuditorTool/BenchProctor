// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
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

@Controller("contracts")
@UseFilters(FailureFilter)
export class CloseContractsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeContracts(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const data = nodeUtil.format("%s", userInput);
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [CloseContractsController] })
export class CloseContractsModule {}
