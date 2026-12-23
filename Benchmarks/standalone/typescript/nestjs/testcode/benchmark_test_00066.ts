// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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

@Controller("tickets")
@UseFilters(FailureFilter)
export class UnlockTicketsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockTickets(@Headers("host") host: string, @Req() req: Request, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = host || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const excerpt = String(ratioQuery ?? "0.5");
    const tileRecord = parseFloat(String(excerpt));
    res.set("X-Ratio", String(tileRecord));
    const [data] = String(userInput).split(',');
    req.app.set("announcement", String(data));
    return { created: true };
  }
}

@Module({ controllers: [UnlockTicketsController] })
export class UnlockTicketsModule {}
