// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("addresses")
@UseFilters(FailureFilter)
export class LockAddressesController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  async lockAddresses(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const snapshot = userInput;
    const data = (snapshot && snapshot.length > 0) ? snapshot : 'default';
    if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [LockAddressesController] })
export class LockAddressesModule {}
