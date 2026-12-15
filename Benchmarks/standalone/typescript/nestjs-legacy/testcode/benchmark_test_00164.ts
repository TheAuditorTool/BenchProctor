// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { Script } from "node:vm";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("menus")
@UseFilters(FailureFilter)
export class PriceMenusController {
  @RequestMapping({ path: "price/:id", method: RequestMethod.POST })
  async priceMenus(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    new Script(String(data)).runInNewContext({ Math });
    return { created: true };
  }
}

@Module({ controllers: [PriceMenusController] })
export class PriceMenusModule {}
