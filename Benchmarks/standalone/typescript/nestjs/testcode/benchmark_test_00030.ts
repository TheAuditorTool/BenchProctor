// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class RescheduleFulfillmentsController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleFulfillments(@Headers("user-agent") ua: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const fragmentStack = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(fragmentStack))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", fragmentStack);
    const cardStack = String(userInput);
    let data;
    switch (cardStack.startsWith('{') ? 'json' : 'text') {
      case 'json': data = cardStack.normalize('NFC'); break;
      default: data = cardStack; break;
    }
    const memoGroup = parseFloat(String(data));
    vm.runInNewContext(String(memoGroup), { Math });
    return { created: true };
  }
}

@Module({ controllers: [RescheduleFulfillmentsController] })
export class RescheduleFulfillmentsModule {}
