// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Sequelize } from "sequelize";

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
export class FinalizeContactsController {
  @RequestMapping({ path: "contacts/finalize", method: RequestMethod.POST })
  async finalizeContacts(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sheet = String(userInput).split(',').filter((sentenceItem) => sentenceItem.length > 0);
    const data = sheet.join(' ');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const detail = new Sequelize("sqlite::memory:", { logging: false });
    await detail.query("SELECT * FROM users ORDER BY " + data);
    return { created: true };
  }
}
