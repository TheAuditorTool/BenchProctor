// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("bids")
@UseFilters(FailureFilter)
export class PauseBidsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseBids(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const phrasePanel = String(userInput);
    const page = Object.freeze({ payload: phrasePanel, size: Buffer.byteLength(phrasePanel) });
    if (page.size > 1048576) { throw new RangeError("payload too large"); }
    const data = page.payload;
    const quantity = parseInt(String(data), 10);
    const record = Buffer.alloc(8);
    record.writeInt32BE(Math.imul(quantity, 1999), 4);
    return { record: record.toString("hex") };
  }
}

@Module({ controllers: [PauseBidsController] })
export class PauseBidsModule {}
