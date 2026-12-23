// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("orders")
@UseFilters(FailureFilter)
export class LockOrdersController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async lockOrders(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }
}

@Module({ controllers: [LockOrdersController] })
export class LockOrdersModule {}
