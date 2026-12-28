// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenLotsController {
  @RequestMapping({ path: "lots/reopen", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async reopenLots(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const content = fs.openSync("/dev/urandom", "r");
    const slotCard = Buffer.alloc(16);
    fs.readSync(content, slotCard, 0, 16, null);
    fs.closeSync(content);
    const token = slotCard.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
