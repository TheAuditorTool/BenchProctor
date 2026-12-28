// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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
export class ReassignShiftsController {
  @RequestMapping({ path: "shifts/reassign", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async reassignShifts(@Headers("user-agent") ua: string, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const subject = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(subject))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", subject);
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + data + "</div>";
  }
}
