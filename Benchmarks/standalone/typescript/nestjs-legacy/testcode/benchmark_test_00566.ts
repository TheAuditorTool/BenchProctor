// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("payouts")
@UseFilters(FailureFilter)
export class DuplicatePayoutsController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicatePayouts(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = content.value;
    const recordCount = parseInt(String(data), 10);
    const table = new ArrayBuffer((recordCount * 64) >>> 0);
    return { allocated: table.byteLength };
  }
}

@Module({ controllers: [DuplicatePayoutsController] })
export class DuplicatePayoutsModule {}
