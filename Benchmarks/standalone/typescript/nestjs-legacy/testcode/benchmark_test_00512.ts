// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("products")
@UseFilters(FailureFilter)
export class UnlockProductsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockProducts(@Headers("accept") accept: string, @Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const row = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(row))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", row);
    if (!/^(asc|desc|name|created)$/.test(String(userInput))) { throw new BadRequestException({error:"invalid"}); }
    Object.assign(req.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [UnlockProductsController] })
export class UnlockProductsModule {}
