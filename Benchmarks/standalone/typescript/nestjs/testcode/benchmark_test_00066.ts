// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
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

@Controller("customers")
@UseFilters(FailureFilter)
export class PinCustomersController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinCustomers(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}

@Module({ controllers: [PinCustomersController] })
export class PinCustomersModule {}
