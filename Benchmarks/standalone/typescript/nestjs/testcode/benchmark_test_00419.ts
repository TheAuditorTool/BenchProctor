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

@Controller("warranties")
@UseFilters(FailureFilter)
export class ListWarrantiesController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listWarranties(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = note.value;
    const segmentBlock = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const { quota: field } = segmentBlock.get(String(data))!;
    return { quota: field };
  }
}

@Module({ controllers: [ListWarrantiesController] })
export class ListWarrantiesModule {}
