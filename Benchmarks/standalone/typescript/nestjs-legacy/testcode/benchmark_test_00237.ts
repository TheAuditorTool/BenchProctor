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

@Controller("receipts")
@UseFilters(FailureFilter)
export class TransferReceiptsController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  async transferReceipts(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
    if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { throw new BadRequestException({ error: "result out of range" }); }
    return { total };
  }
}

@Module({ controllers: [TransferReceiptsController] })
export class TransferReceiptsModule {}
