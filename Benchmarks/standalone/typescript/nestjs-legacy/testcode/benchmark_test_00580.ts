// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ActivateStoresController {
  @Post()
  async activateStores(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request): Promise<unknown> {
    const userInput = forwardedHost || "";
    const [data] = String(userInput).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [ActivateStoresController] })
export class ActivateStoresModule {}
