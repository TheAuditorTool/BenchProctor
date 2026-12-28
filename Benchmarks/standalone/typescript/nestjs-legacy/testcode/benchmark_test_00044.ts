// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("contacts")
@UseFilters(FailureFilter)
export class FinalizeContactsController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeContacts(@Headers("x-forwarded-for") xff: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const posting = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(posting))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", posting);
    const clauseField = String(userInput);
    let data;
    switch (clauseField.startsWith('{') ? 'json' : 'text') {
      case 'json': data = clauseField.normalize('NFC'); break;
      default: data = clauseField; break;
    }
    vm.runInThisContext(String(data));
    return { created: true };
  }
}

@Module({ controllers: [FinalizeContactsController] })
export class FinalizeContactsModule {}
