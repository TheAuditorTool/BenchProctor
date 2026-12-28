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

@Controller("tours")
@UseFilters(FailureFilter)
export class RescheduleToursController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleTours(@Headers("user-agent") ua: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const sentence = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(sentence))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", sentence);
    const draftField = String(userInput);
    let data;
    switch (draftField.startsWith('{') ? 'json' : 'text') {
      case 'json': data = draftField.normalize('NFC'); break;
      default: data = draftField; break;
    }
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}

@Module({ controllers: [RescheduleToursController] })
export class RescheduleToursModule {}
