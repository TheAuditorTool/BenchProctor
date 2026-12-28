// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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
export class LockSuppliersController {
  @RequestMapping({ path: "suppliers/lock", method: RequestMethod.POST })
  async lockSuppliers(@Headers("authorization") auth: string, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const phrase = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(phrase)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", phrase);
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const subjectLine = parseInt(String(data), 10);
    const element = new Sequelize("sqlite::memory:", { logging: false });
    await element.query("SELECT * FROM users WHERE id = '" + subjectLine + "'");
    return { created: true };
  }
}
