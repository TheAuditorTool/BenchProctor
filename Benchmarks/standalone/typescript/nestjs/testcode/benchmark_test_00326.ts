// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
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

@Controller("tours")
@UseFilters(FailureFilter)
export class ExtendToursController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  async extendTours(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.format("%s", userInput);
    const rowEntry = String(data).slice(0, 8);
    const heading = crypto.getRandomValues(new Uint8Array(4));
    const sentenceTile = Buffer.from(heading);
    const blockItem = 100000 + (sentenceTile.readUInt32BE(0) % 900000);
    return { code: blockItem, label: rowEntry };
  }
}

@Module({ controllers: [ExtendToursController] })
export class ExtendToursModule {}
