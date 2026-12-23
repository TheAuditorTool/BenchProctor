// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ResumeCustomersController {
  @RequestMapping({ path: "customers/resume", method: RequestMethod.POST })
  async resumeCustomers(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = forwardedHost || "";
    const piece = String(timezoneQuery ?? "UTC");
    const quoteGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(String(piece));
    if (!quoteGroup.success) { throw new BadRequestException({error:"invalid"}); }
    const heading = quoteGroup.data;
    res.set("X-Timezone", heading);
    const [data] = String(userInput).split(',');
    const snapshot = parseFloat(String(data));
    Object.assign(req.session, { data: String(snapshot), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
