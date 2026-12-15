// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("stores")
@UseFilters(FailureFilter)
export class SuspendStoresController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  async suspendStores(@Body("field") field: string, @Req() req: Request): Promise<unknown> {
    const userInput = field || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    req.app.locals.announcement = String(processed);
    return { created: true };
  }
}

@Module({ controllers: [SuspendStoresController] })
export class SuspendStoresModule {}
